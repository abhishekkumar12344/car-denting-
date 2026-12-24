import { FAQItem, Testimonial } from '../types';

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Rajesh Nair',
    role: 'Owner, Honda City ZX',
    vehicle: 'Honda City ZX · Silver',
    service: 'Vehicle Denting & Repair',
    rating: 5,
    comment:
      'A cab brushed my front fender and both left doors. ApexCoat pulled the crease without pushing thick putty and matched the metallic silver so closely that even under noon sunlight you cannot spot the blend.',
    date: '2026-11-20',
    approved: true,
  },
  {
    id: 'rev-2',
    name: 'Priya Menon',
    role: 'Product Lead, Bengaluru',
    vehicle: 'Hyundai Creta · Obsidian Black',
    service: 'Ceramic Coating',
    rating: 5,
    comment:
      'After two years of apartment washes, the black paint looked grey with swirl marks. Their two-stage correction and 9H ceramic brought back genuine mirror depth. Handed over right on the promised evening.',
    date: '2026-11-08',
    approved: true,
  },
  {
    id: 'rev-3',
    name: 'Vikramaditya Rao',
    role: 'Fleet Manager, Southern Freight',
    vehicle: '4 × Heavy Trucks',
    service: 'Truck & Bus Painting',
    rating: 5,
    comment:
      'Most workshops cannot fit sleeper cabins cleanly. Their heavy bay handled four of our highway trucks over consecutive weekends with durable PU coating and zero rust bubbling after a full monsoon.',
    date: '2026-10-25',
    approved: true,
  },
  {
    id: 'rev-4',
    name: 'Siddharth Kulkarni',
    role: 'Motorcycle Enthusiast',
    vehicle: 'Royal Enfield Continental GT',
    service: 'Bike Painting',
    rating: 5,
    comment:
      'The dual-tone orange and charcoal tank finish is sharper than factory paint. Clear-coat edges are completely smooth, no dust nibs, and fuel spills wipe right off.',
    date: '2026-10-12',
    approved: true,
  },
  {
    id: 'rev-5',
    name: 'Ananya Deshmukh',
    role: 'Architect, Indiranagar',
    vehicle: 'Mahindra XUV700',
    service: 'Accident Damage Restoration',
    rating: 4,
    comment:
      'Clear itemized estimate before starting, WhatsApp photo updates at primer and booth stages, and honest advice on repairing the bumper instead of forcing a replacement.',
    date: '2026-09-30',
    approved: true,
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How close will the repainted panel match my factory color?',
    answer:
      'We scan adjacent factory panels with a digital spectrophotometer that accounts for sun fading and metallic flake angle, then spray test cards before blending inside our daylight-lit downdraft booth.',
  },
  {
    question: 'How long does denting and painting typically take?',
    answer:
      'Single-panel scratch or bumper repairs usually finish in 1 working day. Multi-panel denting takes 2–3 days, full car painting takes 5–7 days, and heavy trucks or custom restorations take 4–10 days.',
  },
  {
    question: 'Do you repair both two-wheelers and heavy trucks or buses?',
    answer:
      'Yes. We operate three separate zones: a dust-free studio bay for motorcycles and scooters, two heated car downdraft booths, and a high-clearance industrial bay built for vans, pickups, trucks, and coaches.',
  },
  {
    question: 'Is the online price estimator final?',
    answer:
      'The estimator provides a realistic transparent range using standard INR rates for vehicle category, panel count, damage depth, and paint grade. Final pricing is confirmed after a quick physical inspection for hidden dents or rust.',
  },
  {
    question: 'Do you provide warranty on paintwork and ceramic coating?',
    answer:
      'Yes. Standard full-body paintwork carries a 3-year written warranty against peeling, blistering, and premature fading. Luxury tri-coat builds include a 5-year warranty, and ceramic packages cover 3 to 5 years.',
  },
  {
    question: 'Can I book an appointment for a fleet or multiple vehicles?',
    answer:
      'Certainly. Commercial fleet operators can schedule staggered batch slots, including weekend intake, via the Booking page or by reaching our desk on phone or WhatsApp.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Inspection & Digital Estimate',
    description:
      'Panel depth gauges, dent mapping, and spectrophotometer color scan before any work starts. You approve a written itemized quote.',
  },
  {
    step: '02',
    title: 'Metal Straightening & Prep',
    description:
      'Spot-weld pulling, hammer-and-dolly reshaping, rust treatment, and corrosion-blocking epoxy primer with crisp gap alignment.',
  },
  {
    step: '03',
    title: 'Downdraft Booth Spraying',
    description:
      'Multi-coat OEM-grade base color and UV high-solid clear coat applied in a dust-free heated booth, then baked at 60°C.',
  },
  {
    step: '04',
    title: 'Wet Sanding & Mirror Polish',
    description:
      'Post-cure texture leveling, three-stage rotary compounding, and swirl-free jeweling polish to lock in liquid-deep reflections.',
  },
  {
    step: '05',
    title: 'Quality Check & Handover',
    description:
      'Angled daylight tunnel inspection, trim refitment check, wash delivery, and written warranty documentation.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Mahesh Gowda',
    role: 'Founder & Master Painter',
    experience: '19 years experience',
    specialty: 'Tri-coat metallic matching & downdraft booth finishing',
    initials: 'MG',
  },
  {
    name: 'Harish Shetty',
    role: 'Head of Bodyshop & Denting',
    experience: '15 years experience',
    specialty: 'Steel & aluminum panel straightening, chassis alignment',
    initials: 'HS',
  },
  {
    name: 'Farhan Ahmed',
    role: 'Lead Color Chemist & QC',
    experience: '11 years experience',
    specialty: 'Spectrophotometer formulas, matte & pearl systems',
    initials: 'FA',
  },
  {
    name: 'Kavitha Raman',
    role: 'Service Advisor & Fleet Desk',
    experience: '9 years experience',
    specialty: 'Transparent estimates, insurance documentation, fleet scheduling',
    initials: 'KR',
  },
];
