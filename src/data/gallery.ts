import { GalleryItem } from '../types';
import { IMAGES } from './assets';

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Silver Sedan Door & Fender Restoration',
    vehicle: 'Mid-Size Sedan · Blade Silver Metallic',
    category: 'Cars',
    workType: 'Denting & Blending',
    duration: '3 days',
    location: 'Whitefield Bay 2',
    image: IMAGES.dentAfter,
    beforeImage: IMAGES.dentBefore,
    afterImage: IMAGES.dentAfter,
    description:
      'Deep collision crease across the front passenger door and fender pulled back to factory gauge spec, epoxy primed, spectrophotometer-matched, and blended seamlessly.',
    date: '2026-11-18',
  },
  {
    id: 'gal-2',
    title: 'Charcoal Luxury Sedan Downdraft Refinish',
    vehicle: 'Executive Sedan · Obsidian Charcoal',
    category: 'Painting',
    workType: 'Full Body Painting',
    duration: '6 days',
    location: 'Booth A',
    image: IMAGES.heroBooth,
    description:
      'Full exterior respray in European low-VOC dark charcoal metallic with high-solid ceramic clear coat baked at 60°C for razor-sharp light reflections.',
    date: '2026-11-12',
  },
  {
    id: 'gal-3',
    title: 'Café Racer Tank & Fairing Dual-Tone',
    vehicle: 'Custom Motorcycle · Racing Orange / Satin Charcoal',
    category: 'Bikes',
    workType: 'Custom Two-Wheeler Paint',
    duration: '4 days',
    location: 'Two-Wheeler Studio',
    image: IMAGES.motorcycleRepaint,
    description:
      'Stripped bare steel tank reshaped, lined internally against corrosion, and sprayed in dual-tone pearl racing orange and satin charcoal with hand-masked pinstripe lines.',
    date: '2026-11-05',
  },
  {
    id: 'gal-4',
    title: 'Obsidian SUV 9H Ceramic & Paint Correction',
    vehicle: 'Range Rover Sport · Santorini Black',
    category: 'Restoration',
    workType: 'Rubbing, Polishing & Ceramic',
    duration: '2 days',
    location: 'Detailing Bay 1',
    image: IMAGES.ceramicPolish,
    description:
      'Two-stage rotary cut eliminated severe wash swirls and water spotting before sealing the deep black hood and panels with dual-layer 9H ceramic protection.',
    date: '2026-10-29',
  },
  {
    id: 'gal-5',
    title: 'Long-Haul Sleeper Cab Industrial Refinish',
    vehicle: 'Heavy Commercial Tractor · Silver & Fleet White',
    category: 'Trucks & Buses',
    workType: 'Heavy Vehicle Painting',
    duration: '6 days',
    location: 'Heavy Bay 3',
    image: IMAGES.truckPaint,
    description:
      'Complete cabin steam degrease, zinc epoxy anti-rust primer, and stone-chip-resistant polyurethane two-tone finish built for national highway duty.',
    date: '2026-10-21',
  },
  {
    id: 'gal-6',
    title: 'Collision Dent Assessment & Metal Prep',
    vehicle: 'Family Sedan · Side Impact Intake',
    category: 'Denting',
    workType: 'Accident Damage Repair',
    duration: '4 days',
    location: 'Bodyshop Line 1',
    image: IMAGES.dentBefore,
    beforeImage: IMAGES.dentBefore,
    afterImage: IMAGES.dentAfter,
    description:
      'Initial workshop intake documentation prior to hydraulic panel pulling, crease hammering, and factory clear-coat restoration.',
    date: '2026-10-14',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Cars',
  'Bikes',
  'Trucks & Buses',
  'Denting',
  'Painting',
  'Restoration',
] as const;
