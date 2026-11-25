// Store products and catalog data for MH Technologies

export const CURRENCIES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  JPY: { symbol: '¥', rate: 155, label: 'JPY (¥)' },
  CAD: { symbol: 'CA$', rate: 1.36, label: 'CAD ($)' }
};

export const PRODUCTS = [
  {
    id: 'mh-studio-01',
    name: 'MH Studio 01 Reference',
    tagline: 'Planar Magnetic Open-Back Acoustic Monitor',
    category: 'over-ear',
    price: 649,
    originalPrice: 720,
    rating: 4.96,
    reviewsCount: 168,
    badge: 'FLAGSHIP • BATCH 04',
    inStock: true,
    stockCount: 6,
    isFeatured: true,
    description: 'Developed by MH Technologies for mastering engineers and audio purists. Houses custom 50mm planar magnetic drivers inside CNC-machined aerospace grade 6061-T6 aluminum with magnetic memory-foam cushions wrapped in breathable lambskin.',
    specs: {
      driver: '50mm Custom Planar Magnetic Diaphragm',
      frequency: '5 Hz – 54,000 Hz',
      impedance: '32 Ohms (High-Efficiency)',
      thd: '< 0.018% @ 1kHz, 100dB SPL',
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
    id: 'mh-levitas-turntable',
    name: 'MH Levitas Floating Turntable',
    tagline: 'Magnetically Levitated Analogue Record Player',
    category: 'amps-docks',
    price: 1850,
    originalPrice: 2100,
    rating: 4.99,
    reviewsCount: 42,
    badge: 'LIMITED ALLOCATION',
    inStock: true,
    stockCount: 3,
    isFeatured: true,
    description: 'An acoustic masterpiece engineered by MH Technologies. The 4.8kg solid aircraft aluminum platter floats effortlessly in zero-friction magnetic repulsion, isolating the vinyl record from all motor and floor vibrations.',
    specs: {
      platter: '4.8kg Magnetically Levitated Billet Platter',
      tonearm: '9-inch Carbon-Fiber Monocoque Unipivot Arm',
      cartridge: 'Custom Moving-Coil (MC) Diamond MicroLine Stylus',
      wowAndFlutter: '< 0.02% WRMS (Imperceptible)',
      speed: '33⅓ and 45 RPM with optical strobe calibration',
      chassis: 'Solid milled composite with bead-blasted aluminum plate',
      outputs: 'Pure analogue gold RCA and balanced 5-pin DIN'
    },
    finishes: [
      {
        id: 'matte-black-aluminum',
        name: 'Midnight Anodized Black',
        colorHex: '#17191d',
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'raw-billet-silver',
        name: 'Brushed Silver Billet',
        colorHex: '#c7ccd4',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Zero-contact magnetic levitation bearing eliminates mechanical friction',
      'Ultra-quiet brushless Swiss DC motor with micro-stepper regulation',
      'Anti-static acrylic mat calibrated to vinyl resonance characteristics',
      'Built-in bubble leveling gauge and precision height-adjustable feet'
    ]
  },
  {
    id: 'mh-monolith-sub',
    name: 'MH Monolith Reference Sub',
    tagline: '1200W Isobaric Carbon-Fiber Sub-Bass Tower',
    category: 'architectural',
    price: 2400,
    originalPrice: 2650,
    rating: 4.97,
    reviewsCount: 38,
    badge: 'FLAGSHIP REFERENCE',
    inStock: true,
    stockCount: 4,
    isFeatured: true,
    description: 'Designed for uncompromising low-frequency authority down to 14Hz. Dual opposed 12-inch woven carbon-fiber drivers in a force-canceling push-pull configuration cancel 100% of internal cabinet vibration.',
    specs: {
      amplification: '1200 Watts RMS (2400W Peak) Class-D Pascal Architecture',
      drivers: 'Dual 12" Isobaric Woven Carbon-Fiber Diaphragms',
      frequency: '14 Hz – 180 Hz (±1.5 dB)',
      cabinet: 'Cast acoustic polymer concrete & 12mm milled aluminum spine',
      weight: '44 kg (Monolithic stability)',
      dsp: '32-bit floating point room acoustic optimization DSP',
      inputs: 'Balanced XLR In/Thru, High-Level SpeakON, Wi-Fi Wireless Link'
    },
    finishes: [
      {
        id: 'concrete-charcoal',
        name: 'Cast Mineral Charcoal',
        colorHex: '#222327',
        image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'nordic-stone',
        name: 'Nordic Alabaster Stone',
        colorHex: '#d2d4d8',
        image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Zero cabinet flex through composite mineral-cast acoustic shell',
      'Automated room-mode resonance cancellation via measurement mic',
      'Instantaneous bass transient response with zero overhang',
      'Seamless crossover integration with MH Studio 01 and Linear Horizon'
    ]
  },
  {
    id: 'mh-apex-titanium-iem',
    name: 'MH Apex Titanium Tribrid',
    tagline: '14-Driver Electrostatic In-Ear Monitor',
    category: 'in-ear',
    price: 1290,
    originalPrice: 1450,
    rating: 4.98,
    reviewsCount: 56,
    badge: 'COLLECTOR SERIES',
    inStock: true,
    stockCount: 8,
    isFeatured: true,
    description: 'Precision 3D-laser melted from aerospace Grade 5 titanium. Houses 4 Sonion electrostatic super-tweeters, 8 Knowles balanced armature mids, and 2 isobaric beryllium dynamic sub-bass drivers in a 4-way acoustic crossover.',
    specs: {
      configuration: '14 Drivers Tribrid (4 EST + 8 BA + 2 Dynamic Drivers)',
      frequency: '4 Hz – 82,000 Hz (Ultra Extended Highs)',
      impedance: '18 Ohms @ 1kHz',
      shell: 'Selective Laser Sintered (SLS) Grade 5 Pure Titanium',
      cable: '8-core custom monocrystalline pure silver with swappable plugs',
      weight: '6.4g per earbud'
    },
    finishes: [
      {
        id: 'raw-titanium',
        name: 'Bead-Blasted Grade 5 Titanium',
        colorHex: '#7d818a',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 'mirror-titanium',
        name: 'Hand-Polished Black Titanium',
        colorHex: '#1c1e22',
        image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    features: [
      'Custom acoustic waveguides with zero internal silicone tubing',
      'Electrostatic driver transformer energized without external bias',
      'Medical-grade antimicrobial hypoallergenic surface polish',
      'Includes custom leather presentation vault and 6 pairs of acoustic tips'
    ]
  },
  {
    id: 'mh-sphere-360',
    name: 'MH Sphere 360',
    tagline: 'Architectural Cast-Aluminum Spatial Speaker',
    category: 'architectural',
    price: 890,
    originalPrice: 950,
    rating: 4.92,
    reviewsCount: 88,
    badge: 'ICONIC DESIGN',
    inStock: true,
    stockCount: 12,
    isFeatured: false,
    description: 'A monolithic acoustic sphere sculpted by MH Technologies from solid aircraft-grade recycled aluminum. Dual opposed 4-inch force-cancelling woofers deliver visceral bass down to 28Hz without cabinet vibration.',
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
    id: 'mh-pulse-anc',
    name: 'MH Pulse ANC Ceramic',
    tagline: 'Zirconia Ceramic True Wireless Acoustic Earbuds',
    category: 'in-ear',
    price: 320,
    originalPrice: 350,
    rating: 4.89,
    reviewsCount: 204,
    badge: 'BEST SELLER',
    inStock: true,
    stockCount: 19,
    isFeatured: false,
    description: 'Zirconia ceramic shells fired at 1400°C by MH Technologies for diamond-like scratch resistance and acoustic inertia. Hybrid dual drivers combine beryllium dynamic punch with balanced armature precision.',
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
    id: 'mh-valvola-dac',
    name: 'MH Valvola Tube DAC',
    tagline: 'Balanced Hybrid Dual-Triode Headphone Amplifier',
    category: 'amps-docks',
    price: 1150,
    originalPrice: 1280,
    rating: 4.98,
    reviewsCount: 64,
    badge: 'ARTISAN EDITION',
    inStock: true,
    stockCount: 4,
    isFeatured: false,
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
    id: 'mh-linear-horizon',
    name: 'MH Linear Horizon Atmos',
    tagline: 'Lossless Spatial Atmos Architectural Soundbar',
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
    id: 'mh-billet-stand',
    name: 'MH Billet Stand & Dock',
    tagline: 'Precision Machined Weighted Headphone Easel',
    category: 'amps-docks',
    price: 140,
    originalPrice: 160,
    rating: 4.88,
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
    content: 'In mastering, you need transient response without clinical glare. The planar speed on the MH Studio 01 reproduces instrument decay exactly as captured on analogue tape. An indispensable tool.',
    productName: 'MH Studio 01 Reference',
    date: 'February 2026',
    verified: true
  },
  {
    id: 2,
    author: 'Elena Rostova',
    role: 'Acoustic Architect & Interior Designer',
    location: 'Copenhagen',
    rating: 5,
    title: 'Sculptural mastery that looks as extraordinary as it sounds.',
    content: 'MH Technologies has achieved pure balance. The Levitas floating turntable and Sphere 360 sit in our living salon like Brâncuși bronzes while delivering breathtaking acoustic presence.',
    productName: 'MH Levitas Turntable',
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
    content: 'Measured the Valvola hybrid DAC and Monolith sub on our Audio Precision APx555 analyzer. The noise floor is completely silent, yet the second-order harmonics provide intoxicating musical realism.',
    productName: 'MH Monolith Reference Sub',
    date: 'November 2025',
    verified: true
  }
];

export const PRESS_QUOTES = [
  {
    publication: 'WIRED',
    quote: 'MH Technologies has achieved what few audio houses dare: ultra-high-fidelity reproduction that doubles as modern museum art.'
  },
  {
    publication: 'STEREOPHILE',
    quote: 'The Studio 01 planar headphones and Levitas turntable rewrite performance benchmarks across every acoustic metric.'
  },
  {
    publication: 'WALLPAPER*',
    quote: 'Sublime material integrity. Cast aluminum, vegetable-tanned leather, and Danish wool in absolute architectural harmony.'
  },
  {
    publication: 'SOUND & VISION',
    quote: '5 Stars. Reference grade acoustic engineering from MH Technologies with an uncompromising Nordic design philosophy.'
  }
];

export const FAQS = [
  {
    q: 'How does the MH Technologies 60-Day Studio Audition work?',
    a: 'Every MH Technologies instrument can be evaluated in your personal listening environment for 60 calendar days. If it does not surpass your expectations, return it in original packaging for an immediate 100% refund with prepaid courier freight covered by us.'
  },
  {
    q: 'What is covered under the 5-Year MH Technologies Guarantee?',
    a: 'Our comprehensive artisan warranty covers all planar drivers, magnetic levitation bearings, amplifier circuits, chassis integrity, and internal wiring against manufacturing defects for five full years from delivery date.'
  },
  {
    q: 'How is international shipping handled by MH Technologies?',
    a: 'We ship carbon-neutral via DHL Express or FedEx International Priority directly from our central atelier. All customs clearance duties, import VAT, and door-to-door insurance are included in the checkout total.'
  },
  {
    q: 'Can I personalize my instrument with custom laser engraving?',
    a: 'Yes. Upon ordering any Studio 01, Levitas, or Valvola unit, you can request custom typography or monograms laser-engraved into the inner headband spine or rear aluminum plate at no additional fee.'
  }
];
