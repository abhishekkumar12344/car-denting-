import { DamageLevel, PaintType, ServiceItem, VehicleCategoryId } from '../types';

export const CATEGORY_MULTIPLIERS: Record<VehicleCategoryId, number> = {
  'two-wheeler': 0.58,
  'four-wheeler': 1.0,
  commercial: 1.45,
  heavy: 2.35,
};

export const DAMAGE_MULTIPLIERS: Record<DamageLevel, number> = {
  Minor: 1.0,
  Moderate: 1.38,
  Major: 1.85,
};

export const PAINT_TYPE_MULTIPLIERS: Record<PaintType, { factor: number; note: string }> = {
  'Standard Solid': { factor: 1.0, note: 'High-opacity 2K solid pigment' },
  Metallic: { factor: 1.18, note: 'OEM metallic flake basecoat' },
  Pearl: { factor: 1.32, note: '3-stage mica pearl depth' },
  Matte: { factor: 1.42, note: 'Satin/matte UV clear system' },
  'Custom 2K': { factor: 1.55, note: 'Bespoke tint & tri-coat blend' },
};

export const MODELS_BY_CATEGORY: Record<VehicleCategoryId, string[]> = {
  'two-wheeler': [
    'Honda Activa 6G',
    'Royal Enfield Classic 350',
    'Royal Enfield Continental GT',
    'Yamaha R15 V4',
    'KTM Duke 390',
    'TVS Apache RTR 200',
    'Triumph Speed 400',
    'Bajaj Pulsar NS200',
  ],
  'four-wheeler': [
    'Maruti Suzuki Swift / Baleno',
    'Hyundai Creta',
    'Tata Nexon',
    'Honda City',
    'Mahindra XUV700',
    'Toyota Innova Crysta',
    'BMW 3 Series / Luxury Sedan',
    'Mercedes-Benz / SUV Luxury',
  ],
  commercial: [
    'Tata Ace Gold',
    'Mahindra Bolero Pik-Up',
    'Ashok Leyland Dost+',
    'Force Traveller',
    'Maruti Suzuki Eeco Cargo',
    'Toyota Dzire Tour Taxi',
  ],
  heavy: [
    'Tata Prima / Signa Truck',
    'Ashok Leyland 4220',
    'BharatBenz 3528C',
    'Volvo 9600 Multi-Axle Bus',
    'Eicher Pro 3015',
    'Container / Flatbed Trailer',
  ],
};

export interface EstimateInput {
  category: VehicleCategoryId;
  model: string;
  service: ServiceItem;
  damageLevel: DamageLevel;
  paintType: PaintType;
  panels: number;
}

export interface EstimateResult {
  low: number;
  mid: number;
  high: number;
  baseCost: number;
  damageAdjustment: number;
  paintAdjustment: number;
  gstEstimate: number;
  estimatedDays: string;
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const { category, model, service, damageLevel, paintType, panels } = input;

  // Special smart scaling so full-body services for bikes or heavy trucks stay realistic
  let catFactor = CATEGORY_MULTIPLIERS[category];
  if (service.id === 'bike-painting' && category === 'two-wheeler') {
    catFactor = 1.0;
  } else if (service.id === 'truck-bus-painting' && category === 'heavy') {
    catFactor = 1.0;
  } else if (service.id === 'commercial-vehicle-painting' && category === 'commercial') {
    catFactor = 1.0;
  }

  const isLuxury = /bmw|mercedes|range rover|luxury|volvo/i.test(model);
  const modelFactor = isLuxury ? 1.28 : 1.0;

  const panelCount = service.perPanelEligible ? Math.max(1, Math.min(12, panels)) : 1;
  // Bulk multi-panel discount after 3 panels
  const panelMultiplier =
    service.perPanelEligible && panelCount > 3
      ? 3 + (panelCount - 3) * 0.85
      : panelCount;

  const baseCost = Math.round((service.startingPrice * catFactor * modelFactor * panelMultiplier) / 100) * 100;
  const damageFactor = DAMAGE_MULTIPLIERS[damageLevel];
  const paintFactor = PAINT_TYPE_MULTIPLIERS[paintType].factor;

  const afterDamage = Math.round((baseCost * damageFactor) / 100) * 100;
  const damageAdjustment = afterDamage - baseCost;

  const subtotal = Math.round((afterDamage * paintFactor) / 100) * 100;
  const paintAdjustment = subtotal - afterDamage;

  const gstEstimate = Math.round(subtotal * 0.18);
  const mid = subtotal;
  const low = Math.round((subtotal * 0.9) / 100) * 100;
  const high = Math.round((subtotal * 1.15) / 100) * 100;

  let estimatedDays = service.duration;
  if (service.perPanelEligible && panelCount >= 4) {
    estimatedDays = '3 – 5 days';
  } else if (damageLevel === 'Major' && category !== 'two-wheeler') {
    estimatedDays = '5 – 8 days';
  } else if (category === 'heavy') {
    estimatedDays = '5 – 9 days';
  }

  return {
    low,
    mid,
    high,
    baseCost,
    damageAdjustment,
    paintAdjustment,
    gstEstimate,
    estimatedDays,
  };
}
