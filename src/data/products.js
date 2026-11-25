// Store products and catalog data for AETHER ATELIER

export const CURRENCIES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  JPY: { symbol: '¥', rate: 155, label: 'JPY (¥)' },
  CAD: { symbol: 'CA$', rate: 1.36, label: 'CAD ($)' }
};

export const PRODUCTS = [
  {
    id: 'aether-studio-01',
    name: 'AETHER Studio 01',
    tagline: 'Planar Magnetic Reference Headphones',
    category: 'over-ear',
    price: 649,
    originalPrice: 720,
    rating: 4.95,
    reviewsCount: 142,
    badge: 'FLAGSHIP • BATCH 04',
    inStock: true,
    stockCount: 6,
    isFeatured: true,
    description: 'Engineered for audio mastering engineers and uncompromising purists. Houses proprietary 50mm planar magnetic drivers inside CNC-machined aerospace grade aluminum with magnetic memory-foam ear cushions wrapped in breathable lambskin.',
    specs: {
      driver: '50mm Custom Planar Magnetic Diaphragm',
      frequency: '5 Hz – 54,000 Hz',
      impedance: '32 Ohms (High-Efficiency)',
      thd: '< 0.02% @ 1kHz, 100dB SPL',
      weight: '385g',
      connectivity: 'Dual 3.5mm balanced to 4.4mm Pentaconn & 6.35mm gold adapter',
      dac: 'Supports lossless up to 32-bit / 384kHz'
    },
    finishes: [
      {
        id: 'obsidian',
        name: 'Obsidian Black',
        colorHex: '#18191c',
        image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'titanium',
        name: 'Matte Titanium',
        colorHex: '#71757e',
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'brass',
        name: 'Brushed Brass Accent',
        colorHex: '#bfa15f',
        image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Ultra-thin 1.5 micron tensioned polyimide planar membrane',
      'Acoustic pressure release dampeners to eliminate ear fatigue',
      'Detachable oxygen-free silver-plated copper cabling',
      'Individually serialized and hand-tuned in Copenhagen Atelier'
    ]
  },
  {
    id: 'aether-sphere-mono',
    name: 'AETHER Sphere 360',
    tagline: 'Architectural Cast-Aluminum Spatial Speaker',
    category: 'architectural',
    price: 890,
    originalPrice: 950,
    rating: 4.92,
    reviewsCount: 88,
    badge: 'ICONIC DESIGN',
    inStock: true,
    stockCount: 12,
    isFeatured: true,
    description: 'A monolithic sphere sculpted from solid aircraft-grade recycled aluminum. Dual opposed 4-inch force-cancelling woofers deliver visceral bass down to 28Hz without cabinet vibration.',
    specs: {
      driver: 'Dual 4" Force-Cancelling Subwoofers + 1.25" Silk Dome Tweeter',
      frequency: '28 Hz – 28,000 Hz',
      amplifier: '300W Class-D Pascal Architecture',
      thd: '< 0.05%',
      weight: '6.4 kg',
      connectivity: 'Wi-Fi 6, AirPlay 2, Spotify Connect, Roon Ready, Optical & RCA',
      dimensions: '260mm diameter sphere'
    },
    finishes: [
      {
        id: 'nordic-chalk',
        name: 'Nordic Chalk Matte',
        colorHex: '#d8d9db',
        image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'anodized-graphite',
        name: 'Anodized Charcoal',
        colorHex: '#22252a',
        image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Zero-resonance monocoque aluminum chassis',
      'Automatic room calibration via embedded MEMS microphone array',
      'True stereo pairing across two synchronized units',
      'Danish Kvadrat acoustic wool cover'
    ]
  },
  {
    id: 'aether-air-in-ear',
    name: 'AETHER Pulse ANC',
    tagline: 'Ceramic Acoustic True Wireless Earbuds',
    category: 'in-ear',
    price: 320,
    originalPrice: 350,
    rating: 4.88,
    reviewsCount: 204,
    badge: 'BEST SELLER',
    inStock: true,
    stockCount: 19,
    isFeatured: false,
    description: 'Zirconia ceramic shells fired at 1400°C for diamond-like scratch resistance and acoustic inertia. Hybrid dual drivers combine beryllium dynamic punch with balanced armature precision.',
    specs: {
      driver: '10mm Beryllium Dynamic + Knowles Balanced Armature',
      frequency: '10 Hz – 40,000 Hz (Hi-Res Certified)',
      battery: '10h earbuds + 32h wireless charging case (42h total)',
      anc: 'Adaptive Hybrid ANC up to -45dB',
      weight: '5.2g per earbud',
      codecs: 'LDAC, aptX Lossless, AAC, SBC, LC3'
    },
    finishes: [
      {
        id: 'ceramic-white',
        name: 'Zirconia White',
        colorHex: '#f1f1f3',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'ceramic-black',
        name: 'Smoked Ceramic',
        colorHex: '#1b1d22',
        image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Pure zirconia ceramic acoustic chamber for zero enclosure resonance',
      '6-microphone beamforming with AI wind noise suppression',
      'Qi wireless rapid charging (15 min charge = 4 hours playback)',
      'IPX5 water and sweat resistance'
    ]
  },
  {
    id: 'aether-amp-dac',
    name: 'AETHER Valvola DAC',
    tagline: 'Pure Balanced Hybrid Tube Headphone Amplifier',
    category: 'amps-docks',
    price: 1150,
    originalPrice: 1280,
    rating: 4.98,
    reviewsCount: 64,
    badge: 'COLLECTOR EDITION',
    inStock: true,
    stockCount: 4,
    isFeatured: true,
    description: 'Dual matched Electro-Harmonix 6922 triode vacuum tubes mated to an ESS Sabre ES9038PRO reference DAC chip. Delivers organic harmonic warmth with surgical holographic detail.',
    specs: {
      dacChip: 'Dual ESS ES9038PRO HyperStream II Architecture',
      tubeComplement: '2x Matched Vintage-Grade Russian 6922 Triodes',
      outputPower: '6000mW @ 32 Ohms, 850mW @ 600 Ohms',
      snr: '124dB (Balanced Output)',
      thd: '< 0.0003% (Solid-State stage) / 0.1% (Tube stage)',
      weight: '4.8 kg CNC Aluminum Enclosure',
      inputs: 'USB-C, Optical, Coaxial, Balanced XLR, RCA Analog'
    },
    finishes: [
      {
        id: 'raw-aluminum',
        name: 'Brushed Silver Billet',
        colorHex: '#c2c6cd',
        image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'black-anodized',
        name: 'Stealth Black',
        colorHex: '#111317',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Switchable output mode: Pure Solid-State Precision or Tube Euphonic Warmth',
      'Stepped attenuator volume knob machined from solid brass',
      'Linear power supply with shielded toroidal transformer',
      'Native DSD512 and PCM 768kHz playback'
    ]
  },
  {
    id: 'aether-linear-bar',
    name: 'AETHER Linear Horizon',
    tagline: 'Lossless Spatial Atmos Soundbar & Sub',
    category: 'architectural',
    price: 1450,
    originalPrice: 1600,
    rating: 4.91,
    reviewsCount: 76,
    badge: 'STUDIO GRADE',
    inStock: true,
    stockCount: 7,
    isFeatured: false,
    description: 'Sculpted from a single 44-inch extrusion of bead-blasted aluminum with warm walnut endcaps. 11 discrete amplifiers power 9 custom drivers to project a true 5.1.2 Dolby Atmos sound field.',
    specs: {
      channels: '5.1.2 Discrete Acoustic Channels',
      totalPower: '550 Watts Continuous Class-D',
      frequency: '32 Hz – 22,000 Hz',
      inputs: 'eARC HDMI 2.1, Optical, Wi-Fi, Bluetooth 5.3',
      dimensions: '1120 x 78 x 120 mm',
      weight: '8.8 kg'
    },
    finishes: [
      {
        id: 'walnut-black',
        name: 'Walnut & Black Aluminum',
        colorHex: '#201f1e',
        image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'oak-silver',
        name: 'Nordic Oak & Silver',
        colorHex: '#b9aba0',
        image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Room-sensing acoustic beamforming calibrated to room geometry',
      'Integrated dedicated wireless low-frequency transmission link',
      'Full Dolby Atmos and DTS:X cinema decoding',
      'Zero synthetic processing — preserves analogue instrument timbre'
    ]
  },
  {
    id: 'aether-stand-dock',
    name: 'AETHER Billet Stand',
    tagline: 'Precision Machined Weighted Headphone Easel',
    category: 'amps-docks',
    price: 140,
    originalPrice: 160,
    rating: 4.87,
    reviewsCount: 118,
    badge: 'ESSENTIAL',
    inStock: true,
    stockCount: 35,
    isFeatured: false,
    description: 'Crafted from 1.8 kilograms of solid aircraft aluminum with a contoured silicone cradle that protects headband memory foam and prevents leather creasing.',
    specs: {
      material: '6061-T6 Billet Aluminum & Medical Silicone',
      weight: '1,820 grams (Ultra-Stable)',
      dimensions: '280 x 140 x 140 mm',
      base: 'Laser-etched micro-suction silicone foot'
    },
    finishes: [
      {
        id: 'space-slate',
        name: 'Space Slate',
        colorHex: '#252930',
        image: 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'raw-brass',
        name: 'Heavy Raw Brass',
        colorHex: '#c7a762',
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Engineered weight distribution resists accidental tip-over',
      'Curved head-support contour mimics natural skull curvature',
      'Integrated cable management groove at the rear spine'
    ]
  }
];

export const REVIEWS = [
  {
    id: 1,
    author: 'Julian M. Vance',
    role: 'Grammy-Nominated Mastering Engineer',
    location: 'Berlin / London',
    rating: 5,
    title: 'The truest midrange translation I have tested in a decade.',
    content: 'In mastering, you need transient response without clinical glare. The planar speed on the Studio 01 reproduces instrument decay exactly as captured on analogue tape. An indispensable tool.',
    productName: 'AETHER Studio 01',
    date: 'February 2026',
    verified: true
  },
  {
    id: 2,
    author: 'Elena Rostova',
    role: 'Architect & Interior Designer',
    location: 'Copenhagen',
    rating: 5,
    title: 'Sculptural mastery that looks as extraordinary as it sounds.',
    content: 'Most high-end audio gear looks like lab equipment. The Sphere 360 sits in our living salon like a Brâncuși bronze while filling 80 square meters with pure, effortless acoustic presence.',
    productName: 'AETHER Sphere 360',
    date: 'January 2026',
    verified: true
  },
  {
    id: 3,
    author: 'Kenji Takahashi',
    role: 'Acoustic Researcher',
    location: 'Tokyo',
    rating: 5,
    title: 'Total harmonic distortion is virtually non-existent.',
    content: 'Measured the Valvola hybrid DAC on our Audio Precision APx555 analyzer. The noise floor is silent, yet the 6922 triode second-order harmonics provide intoxicating musical realism.',
    productName: 'AETHER Valvola DAC',
    date: 'November 2025',
    verified: true
  }
];

export const PRESS_QUOTES = [
  {
    publication: 'WIRED',
    quote: 'AETHER has achieved what few audio houses dare: high-fidelity reproduction that doubles as modern museum art.'
  },
  {
    publication: 'STEREOPHILE',
    quote: 'The Studio 01 planar headphones rewrite the performance benchmark in the under-$1,500 category.'
  },
  {
    publication: 'WALLPAPER*',
    quote: 'Sublime material integrity. Cast aluminum, vegetable-tanned leather, and Danish wool in absolute harmony.'
  },
  {
    publication: 'SOUND & VISION',
    quote: '5 Stars. Reference grade acoustic engineering with an obsessive Scandinavian design philosophy.'
  }
];

export const FAQS = [
  {
    q: 'How does the 60-Day Studio Audition work?',
    a: 'Every Atelier instrument can be tested in your personal listening environment for 60 calendar days. If it does not surpass your expectations, return it in original packaging for an immediate 100% refund, with prepaid courier freight covered by us.'
  },
  {
    q: 'What is covered under the 5-Year Atelier Warranty?',
    a: 'Our comprehensive warranty covers all driver components, acoustic diaphragms, amplifier circuits, chassis integrity, and internal wiring against manufacturing defects for five full years from delivery date.'
  },
  {
    q: 'How is international shipping handled?',
    a: 'We ship carbon-neutral via DHL Express or FedEx International Priority directly from our central atelier. All customs clearance duties, import VAT, and door-to-door insurance are included in the checkout total.'
  },
  {
    q: 'Can I personalize my instrument with custom laser engraving?',
    a: 'Yes. Upon ordering any Studio 01 or Valvola unit, you can request custom typography or monograms engraved into the inner headband spine or rear aluminum plate at no additional fee.'
  }
];
