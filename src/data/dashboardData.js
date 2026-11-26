// Telemetry, allocation, and acoustic calibration data for MH Technologies Dashboard

export const DASHBOARD_PERIODS = {
  'nov-2026': {
    label: 'November 2026',
    kpis: [
      {
        id: 'revenue',
        label: 'Net allocation revenue',
        value: '$184,920',
        change: '+14.2% vs October',
        positive: true
      },
      {
        id: 'calibrated',
        label: 'Units calibrated',
        value: '312',
        change: '28 more vs October',
        positive: true
      },
      {
        id: 'variance',
        label: 'Mean channel variance',
        value: '0.14 dB',
        change: '0.04 dB tighter vs Batch 03',
        positive: true
      },
      {
        id: 'auditions',
        label: 'Active home auditions',
        value: '47',
        change: '94% retention rate',
        positive: true
      }
    ],
    series: [
      { label: 'Jun', batch04: 94200, batch03: 81400 },
      { label: 'Jul', batch04: 108500, batch03: 89200 },
      { label: 'Aug', batch04: 121800, batch03: 96400 },
      { label: 'Sep', batch04: 139400, batch03: 104100 },
      { label: 'Oct', batch04: 161900, batch03: 112600 },
      { label: 'Nov', batch04: 184920, batch03: 118300 }
    ]
  },
  'q4-2026': {
    label: 'Q4 2026',
    kpis: [
      {
        id: 'revenue',
        label: 'Net allocation revenue',
        value: '$346,820',
        change: '+18.6% vs Q3 2026',
        positive: true
      },
      {
        id: 'calibrated',
        label: 'Units calibrated',
        value: '596',
        change: '64 more vs Q3 2026',
        positive: true
      },
      {
        id: 'variance',
        label: 'Mean channel variance',
        value: '0.15 dB',
        change: '0.03 dB tighter vs Q3',
        positive: true
      },
      {
        id: 'auditions',
        label: 'Active home auditions',
        value: '89',
        change: '93% retention rate',
        positive: true
      }
    ],
    series: [
      { label: 'Wk 40', batch04: 68400, batch03: 54100 },
      { label: 'Wk 41', batch04: 74200, batch03: 58900 },
      { label: 'Wk 42', batch04: 81900, batch03: 62300 },
      { label: 'Wk 43', batch04: 89500, batch03: 67800 },
      { label: 'Wk 44', batch04: 96100, batch03: 71200 },
      { label: 'Wk 45', batch04: 108700, batch03: 74600 }
    ]
  }
};

export const INSTRUMENT_SHARE = [
  {
    id: 'mh-studio-01',
    name: 'MH Studio 01 Reference',
    units: 142,
    revenue: '$92,158',
    share: 50,
    isLead: true
  },
  {
    id: 'mh-levitas-turntable',
    name: 'MH Levitas Turntable',
    units: 24,
    revenue: '$44,400',
    share: 24,
    isLead: false
  },
  {
    id: 'mh-monolith-sub',
    name: 'MH Monolith Reference Sub',
    units: 11,
    revenue: '$26,400',
    share: 14,
    isLead: false
  },
  {
    id: 'mh-apex-titanium-iem',
    name: 'MH Apex Titanium Tribrid',
    units: 12,
    revenue: '$15,480',
    share: 8,
    isLead: false
  },
  {
    id: 'mh-valvola-dac',
    name: 'MH Valvola Tube DAC',
    units: 6,
    revenue: '$6,482',
    share: 4,
    isLead: false
  }
];

export const UNIT_LEDGER = [
  {
    serial: 'MH-04-084',
    instrument: 'MH Studio 01 Reference',
    finish: 'Obsidian Black',
    thd: '0.016%',
    variance: '0.11 dB',
    destination: 'London, UK',
    status: 'Calibrated',
    value: '$649',
    calibratedBy: 'M. Lindholm'
  },
  {
    serial: 'MH-04-085',
    instrument: 'MH Levitas Turntable',
    finish: 'Midnight Anodized Black',
    thd: '0.019%',
    variance: '0.08 dB',
    destination: 'Tokyo, JP',
    status: 'In transit',
    value: '$1,850',
    calibratedBy: 'S. Kjeldsen'
  },
  {
    serial: 'MH-04-086',
    instrument: 'MH Monolith Reference Sub',
    finish: 'Cast Mineral Charcoal',
    thd: '0.032%',
    variance: '0.18 dB',
    destination: 'Berlin, DE',
    status: 'Audition',
    value: '$2,400',
    calibratedBy: 'M. Lindholm'
  },
  {
    serial: 'MH-04-087',
    instrument: 'MH Apex Titanium Tribrid',
    finish: 'Grade 5 Titanium',
    thd: '0.014%',
    variance: '0.09 dB',
    destination: 'New York, US',
    status: 'Calibrated',
    value: '$1,290',
    calibratedBy: 'A. Nørgaard'
  },
  {
    serial: 'MH-04-088',
    instrument: 'MH Valvola Tube DAC',
    finish: 'Brushed Silver Billet',
    thd: '0.003%',
    variance: '0.05 dB',
    destination: 'Zurich, CH',
    status: 'In transit',
    value: '$1,150',
    calibratedBy: 'S. Kjeldsen'
  },
  {
    serial: 'MH-04-089',
    instrument: 'MH Studio 01 Reference',
    finish: 'Matte Titanium',
    thd: '0.017%',
    variance: '0.12 dB',
    destination: 'Copenhagen, DK',
    status: 'Audition',
    value: '$649',
    calibratedBy: 'A. Nørgaard'
  },
  {
    serial: 'MH-04-090',
    instrument: 'MH Sphere 360',
    finish: 'Nordic Chalk Matte',
    thd: '0.041%',
    variance: '0.16 dB',
    destination: 'Stockholm, SE',
    status: 'Calibrated',
    value: '$890',
    calibratedBy: 'M. Lindholm'
  }
];
