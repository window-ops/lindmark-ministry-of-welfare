/* Figures from the costing model of the Ministry of Welfare. Amounts in billions of krone at 2026 prices unless stated.
   Data: CC BY-SA 4.0, miculpionier (https://miculpionier.ro) */
window.LM_DATA = {
  "years": [
    2027,
    2028,
    2029,
    2030,
    2031,
    2032,
    2033,
    2034,
    2035,
    2036
  ],
  "gdp0": 5600.0,
  "growth": 0.016,
  "gdp": {
    "2027": 5689.6,
    "2028": 5780.6,
    "2029": 5873.1,
    "2030": 5967.1,
    "2031": 6062.6,
    "2032": 6159.6,
    "2033": 6258.1,
    "2034": 6358.3,
    "2035": 6460.0,
    "2036": 6563.3
  },
  "regions": [
    [
      "nordvik",
      "Nordvik",
      620000,
      1
    ],
    [
      "fjordland",
      "Fjordland",
      940000,
      3
    ],
    [
      "ostmark",
      "Ostmark",
      1180000,
      3
    ],
    [
      "mellanland",
      "Mellanland",
      1710000,
      2
    ],
    [
      "vestkyst",
      "Vestkyst",
      1360000,
      2
    ],
    [
      "sundby",
      "Sundby Capital Region",
      3050000,
      1
    ],
    [
      "sydhavn",
      "Sydhavn",
      1140000,
      2
    ]
  ],
  "wave_start": {
    "1": 2028,
    "2": 2030,
    "3": 2031
  },
  "shelter_levels": [
    0.3,
    0.6,
    1.0
  ],
  "pop": 10000000,
  "cats": [
    [
      "core",
      "Core survival needs"
    ],
    [
      "energy",
      "Energy and utilities"
    ],
    [
      "health",
      "Health and care"
    ],
    [
      "learning",
      "Learning and development"
    ],
    [
      "mobility",
      "Mobility and access"
    ],
    [
      "digital",
      "Communication and digital access"
    ],
    [
      "civic",
      "Social and civic needs"
    ],
    [
      "econ",
      "Economic security"
    ]
  ],
  "lines": [
    {
      "id": "food",
      "cat": "core",
      "name": "Food and nutrition",
      "unit": "person",
      "unit_value": 1600,
      "covered": 10000000,
      "delivery": "Entitlement credit",
      "supplier": "Cooperative and licensed grocers",
      "existing": 30.0,
      "saving": 0.14,
      "ramp": "core",
      "basis": "all",
      "gross": 192.0,
      "after_saving": 165.12,
      "net_full": 135.12,
      "per_resident_pm": 1600.0
    },
    {
      "id": "water",
      "cat": "core",
      "name": "Drinking water",
      "unit": "person",
      "unit_value": 120,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Municipal water utilities",
      "existing": 3.0,
      "saving": 0.0,
      "ramp": "core",
      "basis": "all",
      "gross": 14.4,
      "after_saving": 14.4,
      "net_full": 11.4,
      "per_resident_pm": 120.0
    },
    {
      "id": "sanitation",
      "cat": "core",
      "name": "Sanitation and sewage",
      "unit": "person",
      "unit_value": 160,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Municipal utilities",
      "existing": 2.5,
      "saving": 0.0,
      "ramp": "core",
      "basis": "all",
      "gross": 19.2,
      "after_saving": 19.2,
      "net_full": 16.7,
      "per_resident_pm": 160.0
    },
    {
      "id": "shelter",
      "cat": "core",
      "name": "Shelter and housing",
      "unit": "person",
      "unit_value": 1300,
      "covered": 10000000,
      "delivery": "Cost-rent dwelling and shelter credit",
      "supplier": "Housing cooperatives and municipal housing companies",
      "existing": 48.0,
      "saving": 0.18,
      "ramp": "shelter",
      "basis": "all",
      "gross": 156.0,
      "after_saving": 127.92,
      "net_full": 79.92,
      "per_resident_pm": 1300.0
    },
    {
      "id": "clothing",
      "cat": "core",
      "name": "Clothing and footwear",
      "unit": "person",
      "unit_value": 250,
      "covered": 10000000,
      "delivery": "Entitlement credit",
      "supplier": "Cooperative and licensed retailers",
      "existing": 3.0,
      "saving": 0.12,
      "ramp": "core",
      "basis": "all",
      "gross": 30.0,
      "after_saving": 26.4,
      "net_full": 23.4,
      "per_resident_pm": 250.0
    },
    {
      "id": "hygiene",
      "cat": "core",
      "name": "Personal hygiene and household cleaning products",
      "unit": "person",
      "unit_value": 130,
      "covered": 10000000,
      "delivery": "Entitlement credit",
      "supplier": "Cooperative and licensed retailers",
      "existing": 1.0,
      "saving": 0.12,
      "ramp": "core",
      "basis": "all",
      "gross": 15.6,
      "after_saving": 13.728,
      "net_full": 12.728,
      "per_resident_pm": 130.0
    },
    {
      "id": "electricity",
      "cat": "energy",
      "name": "Electricity",
      "unit": "person",
      "unit_value": 180,
      "covered": 10000000,
      "delivery": "Free basic amount",
      "supplier": "Licensed grid suppliers",
      "existing": 4.0,
      "saving": 0.0,
      "ramp": "energy",
      "basis": "all",
      "gross": 21.6,
      "after_saving": 21.6,
      "net_full": 17.6,
      "per_resident_pm": 180.0
    },
    {
      "id": "heating",
      "cat": "energy",
      "name": "Heating and cooling",
      "unit": "person",
      "unit_value": 260,
      "covered": 10000000,
      "delivery": "Free basic amount",
      "supplier": "District energy cooperatives",
      "existing": 5.5,
      "saving": 0.0,
      "ramp": "energy",
      "basis": "all",
      "gross": 31.2,
      "after_saving": 31.2,
      "net_full": 25.7,
      "per_resident_pm": 260.0
    },
    {
      "id": "gas",
      "cat": "energy",
      "name": "Gas, where used for cooking or heating",
      "unit": "person",
      "unit_value": 35,
      "covered": 10000000,
      "delivery": "Free basic amount",
      "supplier": "Licensed gas suppliers",
      "existing": 0.5,
      "saving": 0.0,
      "ramp": "energy",
      "basis": "all",
      "gross": 4.2,
      "after_saving": 4.2,
      "net_full": 3.7,
      "per_resident_pm": 35.0
    },
    {
      "id": "healthcare",
      "cat": "health",
      "name": "Primary and hospital healthcare",
      "unit": "person",
      "unit_value": 2650,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Regional health authorities",
      "existing": 312.0,
      "saving": 0.0,
      "ramp": "health",
      "basis": "all",
      "gross": 318.0,
      "after_saving": 318.0,
      "net_full": 6.0,
      "per_resident_pm": 2650.0
    },
    {
      "id": "mental",
      "cat": "health",
      "name": "Mental health services",
      "unit": "person",
      "unit_value": 240,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Regional health authorities and cooperatives",
      "existing": 21.0,
      "saving": 0.0,
      "ramp": "health",
      "basis": "all",
      "gross": 28.8,
      "after_saving": 28.8,
      "net_full": 7.8,
      "per_resident_pm": 240.0
    },
    {
      "id": "dental",
      "cat": "health",
      "name": "Dental and eye care",
      "unit": "person",
      "unit_value": 170,
      "covered": 10000000,
      "delivery": "Public service and vouchers",
      "supplier": "Regional dental service, licensed practices",
      "existing": 9.0,
      "saving": 0.0,
      "ramp": "health",
      "basis": "all",
      "gross": 20.4,
      "after_saving": 20.4,
      "net_full": 11.4,
      "per_resident_pm": 170.0
    },
    {
      "id": "medicines",
      "cat": "health",
      "name": "Medicines and medical devices",
      "unit": "person",
      "unit_value": 383,
      "covered": 10000000,
      "delivery": "No co-payment",
      "supplier": "Pharmacies",
      "existing": 33.0,
      "saving": 0.0,
      "ramp": "health",
      "basis": "all",
      "gross": 45.96,
      "after_saving": 45.96,
      "net_full": 12.96,
      "per_resident_pm": 383.0
    },
    {
      "id": "maternity",
      "cat": "health",
      "name": "Maternity, reproductive and sexual health services",
      "unit": "person",
      "unit_value": 142,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Regional health authorities",
      "existing": 15.5,
      "saving": 0.0,
      "ramp": "health",
      "basis": "all",
      "gross": 17.04,
      "after_saving": 17.04,
      "net_full": 1.54,
      "per_resident_pm": 142.0
    },
    {
      "id": "disability",
      "cat": "health",
      "name": "Care for people with disabilities or chronic illness",
      "unit": "person",
      "unit_value": 658,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Municipalities and care cooperatives",
      "existing": 64.0,
      "saving": 0.0,
      "ramp": "health",
      "basis": "all",
      "gross": 78.96,
      "after_saving": 78.96,
      "net_full": 14.96,
      "per_resident_pm": 658.0
    },
    {
      "id": "eldercare",
      "cat": "health",
      "name": "Long-term and elderly care",
      "unit": "person",
      "unit_value": 817,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Municipalities and care cooperatives",
      "existing": 81.0,
      "saving": 0.0,
      "ramp": "health",
      "basis": "all",
      "gross": 98.04,
      "after_saving": 98.04,
      "net_full": 17.04,
      "per_resident_pm": 817.0
    },
    {
      "id": "childcare",
      "cat": "learning",
      "name": "Early childhood education and childcare",
      "unit": "child aged 0 to 5",
      "unit_value": 6200,
      "covered": 640000,
      "delivery": "Public service",
      "supplier": "Municipal and cooperative preschools",
      "existing": 38.0,
      "saving": 0.0,
      "ramp": "learning",
      "basis": "child0_5",
      "gross": 47.616,
      "after_saving": 47.616,
      "net_full": 9.616,
      "per_resident_pm": 396.8
    },
    {
      "id": "school",
      "cat": "learning",
      "name": "Schooling and higher education",
      "unit": "person",
      "unit_value": 1583,
      "covered": 10000000,
      "delivery": "Public service and study grant",
      "supplier": "Municipal schools, public universities",
      "existing": 185.0,
      "saving": 0.0,
      "ramp": "learning",
      "basis": "all",
      "gross": 189.96,
      "after_saving": 189.96,
      "net_full": 4.96,
      "per_resident_pm": 1583.0
    },
    {
      "id": "training",
      "cat": "learning",
      "name": "Vocational training and lifelong learning",
      "unit": "adult aged 18 to 64",
      "unit_value": 160,
      "covered": 5830000,
      "delivery": "Learning account",
      "supplier": "Folk colleges, vocational schools, cooperatives",
      "existing": 3.0,
      "saving": 0.0,
      "ramp": "learning",
      "basis": "adult",
      "gross": 11.194,
      "after_saving": 11.194,
      "net_full": 8.194,
      "per_resident_pm": 93.28
    },
    {
      "id": "transport",
      "cat": "mobility",
      "name": "Public transport or personal transport allowance",
      "unit": "person",
      "unit_value": 420,
      "covered": 10000000,
      "delivery": "Zero-fare pass or allowance",
      "supplier": "Regional transport authorities",
      "existing": 18.0,
      "saving": 0.08,
      "ramp": "mobility",
      "basis": "all",
      "gross": 50.4,
      "after_saving": 46.368,
      "net_full": 28.368,
      "per_resident_pm": 420.0
    },
    {
      "id": "access",
      "cat": "mobility",
      "name": "Access to basic goods and services within reasonable distance",
      "unit": "person",
      "unit_value": 63,
      "covered": 10000000,
      "delivery": "Service obligation",
      "supplier": "Municipalities and rural service cooperatives",
      "existing": 1.5,
      "saving": 0.0,
      "ramp": "mobility",
      "basis": "all",
      "gross": 7.56,
      "after_saving": 7.56,
      "net_full": 6.06,
      "per_resident_pm": 63.0
    },
    {
      "id": "phone",
      "cat": "digital",
      "name": "Mobile phone and data",
      "unit": "person aged 8 or older",
      "unit_value": 160,
      "covered": 9150000,
      "delivery": "Device and data plan",
      "supplier": "Repairable-device cooperative, licensed carriers",
      "existing": 0.0,
      "saving": 0.0,
      "ramp": "digital",
      "basis": "age8",
      "gross": 17.568,
      "after_saving": 17.568,
      "net_full": 17.568,
      "per_resident_pm": 146.4
    },
    {
      "id": "internet",
      "cat": "digital",
      "name": "Home internet",
      "unit": "household",
      "unit_value": 320,
      "covered": 4520000,
      "delivery": "Fixed connection",
      "supplier": "Municipal and cooperative broadband",
      "existing": 0.4,
      "saving": 0.0,
      "ramp": "digital",
      "basis": "household",
      "gross": 17.357,
      "after_saving": 17.357,
      "net_full": 16.957,
      "per_resident_pm": 144.64
    },
    {
      "id": "workstation",
      "cat": "digital",
      "name": "Workstation or computer",
      "unit": "adult",
      "unit_value": 140,
      "covered": 8050000,
      "delivery": "Open-firmware device",
      "supplier": "Repairable-device cooperative",
      "existing": 0.0,
      "saving": 0.0,
      "ramp": "digital",
      "basis": "adult_all",
      "gross": 13.524,
      "after_saving": 13.524,
      "net_full": 13.524,
      "per_resident_pm": 112.7
    },
    {
      "id": "digiskills",
      "cat": "digital",
      "name": "Digital skills training",
      "unit": "adult aged 18 to 64",
      "unit_value": 59,
      "covered": 5830000,
      "delivery": "Course place",
      "supplier": "Libraries, folk colleges, cooperatives",
      "existing": 1.2,
      "saving": 0.0,
      "ramp": "digital",
      "basis": "adult",
      "gross": 4.128,
      "after_saving": 4.128,
      "net_full": 2.928,
      "per_resident_pm": 34.397
    },
    {
      "id": "legal",
      "cat": "civic",
      "name": "Legal advice and access to justice",
      "unit": "person",
      "unit_value": 85,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Legal aid offices and licensed counsel",
      "existing": 3.1,
      "saving": 0.0,
      "ramp": "civic",
      "basis": "all",
      "gross": 10.2,
      "after_saving": 10.2,
      "net_full": 7.1,
      "per_resident_pm": 85.0
    },
    {
      "id": "safety",
      "cat": "civic",
      "name": "Personal safety and protection from violence",
      "unit": "person",
      "unit_value": 70,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Municipalities, police, women's and men's shelters",
      "existing": 4.6,
      "saving": 0.0,
      "ramp": "civic",
      "basis": "all",
      "gross": 8.4,
      "after_saving": 8.4,
      "net_full": 3.8,
      "per_resident_pm": 70.0
    },
    {
      "id": "participation",
      "cat": "civic",
      "name": "Social participation and community services",
      "unit": "person",
      "unit_value": 130,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Municipal community centers, libraries",
      "existing": 9.1,
      "saving": 0.0,
      "ramp": "civic",
      "basis": "all",
      "gross": 15.6,
      "after_saving": 15.6,
      "net_full": 6.5,
      "per_resident_pm": 130.0
    },
    {
      "id": "information",
      "cat": "civic",
      "name": "Access to information and civic services",
      "unit": "person",
      "unit_value": 45,
      "covered": 10000000,
      "delivery": "Public service",
      "supplier": "Public broadcaster, civic portal",
      "existing": 2.2,
      "saving": 0.0,
      "ramp": "civic",
      "basis": "all",
      "gross": 5.4,
      "after_saving": 5.4,
      "net_full": 3.2,
      "per_resident_pm": 45.0
    },
    {
      "id": "income",
      "cat": "econ",
      "name": "Income support for those who cannot work",
      "unit": "person unable to work",
      "unit_value": 12000,
      "covered": 520000,
      "delivery": "Monthly payment",
      "supplier": "Basic Needs Agency",
      "existing": 52.0,
      "saving": 0.0,
      "ramp": "econ",
      "basis": "unable",
      "gross": 74.88,
      "after_saving": 74.88,
      "net_full": 22.88,
      "per_resident_pm": 624.0
    },
    {
      "id": "bank",
      "cat": "econ",
      "name": "Financial services such as a bank account",
      "unit": "person",
      "unit_value": 15,
      "covered": 10000000,
      "delivery": "Basic account",
      "supplier": "Postal bank and cooperative banks",
      "existing": 0.2,
      "saving": 0.0,
      "ramp": "econ",
      "basis": "all",
      "gross": 1.8,
      "after_saving": 1.8,
      "net_full": 1.6,
      "per_resident_pm": 15.0
    }
  ],
  "ramps": {
    "econ": [
      0.6,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "civic": [
      0.3,
      0.6,
      0.9,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "digital": [
      0.2,
      0.5,
      0.8,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "health": [
      0.1,
      0.3,
      0.55,
      0.8,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "learning": [
      0.0,
      0.3,
      0.55,
      0.8,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "energy": [
      0.0,
      0.3,
      0.6,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "core": [
      0.0,
      0.4,
      0.7,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "mobility": [
      0.0,
      0.0,
      0.4,
      0.7,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0,
      1.0
    ],
    "shelter": [
      0.0,
      0.1101,
      0.2202,
      0.4933,
      0.6832,
      0.9152,
      1.0,
      1.0,
      1.0,
      1.0
    ]
  },
  "cost_by_cat": {
    "core": [
      0.0,
      88.54,
      157.14,
      238.77,
      253.95,
      272.49,
      279.27,
      279.27,
      279.27,
      279.27
    ],
    "energy": [
      0.0,
      14.1,
      28.2,
      47.0,
      47.0,
      47.0,
      47.0,
      47.0,
      47.0,
      47.0
    ],
    "health": [
      7.17,
      21.51,
      39.44,
      57.36,
      71.7,
      71.7,
      71.7,
      71.7,
      71.7,
      71.7
    ],
    "learning": [
      0.0,
      6.83,
      12.52,
      18.22,
      22.77,
      22.77,
      22.77,
      22.77,
      22.77,
      22.77
    ],
    "mobility": [
      0.0,
      0.0,
      13.77,
      24.1,
      34.43,
      34.43,
      34.43,
      34.43,
      34.43,
      34.43
    ],
    "digital": [
      10.2,
      25.49,
      40.78,
      50.98,
      50.98,
      50.98,
      50.98,
      50.98,
      50.98,
      50.98
    ],
    "civic": [
      6.18,
      12.36,
      18.54,
      20.6,
      20.6,
      20.6,
      20.6,
      20.6,
      20.6,
      20.6
    ],
    "econ": [
      14.69,
      24.48,
      24.48,
      24.48,
      24.48,
      24.48,
      24.48,
      24.48,
      24.48,
      24.48
    ]
  },
  "total_cost": [
    38.23,
    193.31,
    334.87,
    481.5,
    525.9,
    544.44,
    551.22,
    551.22,
    551.22,
    551.22
  ],
  "revenue": {
    "surtax": [
      30.16,
      54.29,
      60.33,
      60.33,
      60.33,
      60.33,
      60.33,
      60.33,
      60.33,
      60.33
    ],
    "capital": [
      22.4,
      40.32,
      44.8,
      44.8,
      44.8,
      44.8,
      44.8,
      44.8,
      44.8,
      44.8
    ],
    "wealth": [
      0.0,
      40.06,
      66.77,
      66.77,
      66.77,
      66.77,
      66.77,
      66.77,
      66.77,
      66.77
    ],
    "inherit": [
      5.4,
      14.4,
      18.0,
      18.0,
      18.0,
      18.0,
      18.0,
      18.0,
      18.0,
      18.0
    ],
    "corp": [
      11.47,
      20.66,
      22.95,
      22.95,
      22.95,
      22.95,
      22.95,
      22.95,
      22.95,
      22.95
    ],
    "ctc": [
      8.0,
      7.2,
      6.4,
      6.0,
      6.0,
      6.0,
      6.0,
      6.0,
      6.0,
      6.0
    ],
    "pcontrib": [
      7.96,
      20.21,
      32.86,
      41.73,
      42.4,
      43.08,
      43.77,
      44.47,
      45.18,
      45.9
    ],
    "econtrib": [
      19.3,
      49.03,
      79.7,
      101.22,
      102.84,
      104.48,
      106.15,
      107.85,
      109.58,
      111.33
    ],
    "land": [
      0.0,
      0.0,
      30.31,
      43.3,
      43.3,
      43.3,
      43.3,
      43.3,
      43.3,
      43.3
    ],
    "ftt": [
      4.5,
      9.0,
      9.0,
      9.0,
      9.0,
      9.0,
      9.0,
      9.0,
      9.0,
      9.0
    ],
    "coop": [
      0.0,
      1.2,
      3.6,
      7.2,
      12.0,
      16.8,
      20.4,
      24.0,
      24.0,
      24.0
    ],
    "transition": [
      8.5,
      8.5,
      8.5,
      8.5,
      8.5,
      0,
      0,
      0,
      0,
      0
    ],
    "growth": [
      3.55,
      18.24,
      32.11,
      46.91,
      52.06,
      54.75,
      56.32,
      57.22,
      58.14,
      59.07
    ],
    "downstream": [
      1.97,
      10.14,
      17.84,
      26.06,
      28.92,
      30.42,
      31.29,
      31.79,
      32.3,
      32.82
    ],
    "admin": [
      2.28,
      5.78,
      9.4,
      11.93,
      12.13,
      12.32,
      12.52,
      12.72,
      12.92,
      13.13
    ],
    "deficit": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ]
  },
  "total_rev": [
    125.5,
    299.03,
    442.56,
    514.69,
    529.98,
    532.99,
    541.59,
    549.19,
    553.25,
    557.38
  ],
  "balance": [
    87.27,
    105.72,
    107.68,
    33.19,
    4.07,
    -11.46,
    -9.63,
    -2.03,
    2.03,
    6.16
  ],
  "fund": [
    87.27,
    192.99,
    300.67,
    333.86,
    337.93,
    326.48,
    316.84,
    314.81,
    316.84,
    323.0
  ],
  "full_revenue": {
    "surtax": 60.33,
    "capital": 44.8,
    "wealth": 66.77,
    "inherit": 18.0,
    "corp": 22.95,
    "ctc": 8.0,
    "pcontrib": 39.16,
    "econtrib": 94.99,
    "land": 43.3,
    "ftt": 9.0
  },
  "full_net": 551.22,
  "full_gross": 1566.99,
  "scenarios": {
    "Baseline": [
      87.3,
      193.0,
      300.7,
      333.9,
      337.9,
      326.5,
      316.8,
      314.8,
      316.8,
      323.0
    ],
    "Recession": [
      87.3,
      193.0,
      284.8,
      299.3,
      293.8,
      282.3,
      272.7,
      270.6,
      272.7,
      278.8
    ],
    "Currency fall": [
      87.3,
      193.0,
      289.5,
      306.7,
      300.1,
      288.7,
      279.0,
      277.0,
      279.0,
      285.2
    ],
    "Wealth tax shortfall": [
      87.3,
      193.0,
      300.7,
      300.5,
      271.2,
      226.3,
      183.3,
      147.9,
      116.5,
      89.3
    ],
    "Supplier failure": [
      87.3,
      193.0,
      297.1,
      280.2,
      229.5,
      201.3,
      171.2,
      145.2,
      123.2,
      129.4
    ],
    "No second-round effects": [
      81.7,
      159.1,
      216.8,
      177.0,
      100.1,
      3.5,
      -93.8,
      -184.8,
      -273.2,
      -358.9
    ],
    "Combined": [
      87.3,
      193.0,
      271.8,
      233.3,
      177.8,
      124.5,
      71.3,
      23.9,
      -19.4,
      -58.7
    ]
  },
  "indicator_years": [
    2016,
    2018,
    2020,
    2022,
    2024,
    2026
  ],
  "indicators": {
    "poverty": {
      "name": "At-risk-of-poverty rate (below 60 percent of median equivalized income)",
      "unit": "percent",
      "hist": [
        11.4,
        11.9,
        13.0,
        14.6,
        16.2,
        17.7
      ],
      "targets": {
        "2030": 12.5,
        "2033": 9.5,
        "2036": 7.5
      }
    },
    "unemployment": {
      "name": "Unemployment rate (ages 15 to 74)",
      "unit": "percent",
      "hist": [
        6.0,
        5.8,
        8.1,
        8.4,
        9.1,
        9.9
      ],
      "targets": {
        "2030": 7.8,
        "2033": 6.2,
        "2036": 5.6
      }
    },
    "youth": {
      "name": "Youth unemployment rate (ages 15 to 24)",
      "unit": "percent",
      "hist": [
        14.2,
        13.8,
        19.4,
        19.9,
        21.3,
        22.8
      ],
      "targets": {
        "2030": 17.5,
        "2033": 13.5,
        "2036": 11.0
      }
    },
    "deprivation": {
      "name": "Severe material and social deprivation",
      "unit": "percent",
      "hist": [
        2.9,
        3.1,
        4.2,
        5.0,
        5.8,
        6.4
      ],
      "targets": {
        "2030": 4.0,
        "2033": 2.5,
        "2036": 1.5
      }
    },
    "housing": {
      "name": "Housing cost overburden (over 40 percent of disposable income)",
      "unit": "percent",
      "hist": [
        8.1,
        8.9,
        10.7,
        12.6,
        14.2,
        15.4
      ],
      "targets": {
        "2030": 11.0,
        "2033": 7.5,
        "2036": 5.0
      }
    },
    "gini": {
      "name": "Gini coefficient of disposable income",
      "unit": "index",
      "hist": [
        0.262,
        0.268,
        0.285,
        0.298,
        0.309,
        0.318
      ],
      "targets": {
        "2030": 0.296,
        "2033": 0.28,
        "2036": 0.268
      }
    }
  },
  "surtax_rows": [
    [
      "Under 200,000",
      1950000,
      108000,
      0.0,
      0.0
    ],
    [
      "200,000 to 349,999",
      2300000,
      276000,
      0.0,
      0.0
    ],
    [
      "350,000 to 499,999",
      1800000,
      421000,
      0.0,
      0.0
    ],
    [
      "500,000 to 699,999",
      1100000,
      585000,
      0.0,
      0.0
    ],
    [
      "700,000 to 899,999",
      420000,
      790000,
      9000.0,
      3.78
    ],
    [
      "900,000 to 1,299,999",
      300000,
      1050000,
      35000.0,
      10.5
    ],
    [
      "1,300,000 to 1,999,999",
      110000,
      1580000,
      94400.0,
      10.384
    ],
    [
      "2,000,000 to 3,999,999",
      55000,
      2750000,
      305000.0,
      16.775
    ],
    [
      "4,000,000 or more",
      15000,
      9400000,
      2142000.0,
      32.13
    ]
  ],
  "wealth_rows": [
    [
      "10 million to 49.9 million",
      190000,
      19000000,
      90000.0,
      17.1
    ],
    [
      "50 million to 199.9 million",
      28000,
      85000000,
      1030000.0,
      28.84
    ],
    [
      "200 million or more",
      2400,
      900000000,
      20600000.0,
      49.44
    ]
  ],
  "surtax_static": 73.57,
  "wealth_static": 95.38,
  "income_brackets": [
    [
      "Under 200,000",
      0,
      1950000,
      108000
    ],
    [
      "200,000 to 349,999",
      200000,
      2300000,
      276000
    ],
    [
      "350,000 to 499,999",
      350000,
      1800000,
      421000
    ],
    [
      "500,000 to 699,999",
      500000,
      1100000,
      585000
    ],
    [
      "700,000 to 899,999",
      700000,
      420000,
      790000
    ],
    [
      "900,000 to 1,299,999",
      900000,
      300000,
      1050000
    ],
    [
      "1,300,000 to 1,999,999",
      1300000,
      110000,
      1580000
    ],
    [
      "2,000,000 to 3,999,999",
      2000000,
      55000,
      2750000
    ],
    [
      "4,000,000 or more",
      4000000,
      15000,
      9400000
    ]
  ],
  "program_share": [
    0.0694,
    0.3507,
    0.6075,
    0.8735,
    0.9541,
    0.9877,
    1.0,
    1.0,
    1.0,
    1.0
  ],
  "calc": {
    "surtax_bands": [
      [
        700000,
        1500000,
        0.1
      ],
      [
        1500000,
        3000000,
        0.18
      ],
      [
        3000000,
        null,
        0.28
      ]
    ],
    "surtax_behavior": 0.18,
    "wealth_bands": [
      [
        10000000.0,
        50000000.0,
        0.01
      ],
      [
        50000000.0,
        200000000.0,
        0.018
      ],
      [
        200000000.0,
        null,
        0.025
      ]
    ],
    "wealth_leakage": 0.3,
    "capital_rate_up": 0.1,
    "capital_exempt": 50000,
    "personal_contrib": 0.03,
    "personal_contrib_from": 300000
  },
  "demographics": {
    "children": 1950000,
    "adults_18_64": 5830000,
    "seniors": 2220000,
    "households": 4520000,
    "child_0_5": 640000,
    "unable": 520000,
    "age8": 9150000
  },
  "eur_rate": 11.2,
  "eur_rate_date": "November 30, 2026",
  "tax_ratio_2026": 44.1,
  "debt_ratio_2026": 38.0,
  "deficit_2026": 0.9,
  "params": {
    "payroll0": 2950.0,
    "employer_contrib": 0.035,
    "employer_behavior": 0.08,
    "personal_behavior": 0.05,
    "capital_base": 560.0,
    "capital_behavior": 0.2,
    "corp_base": 900.0,
    "corp_up": 0.03,
    "corp_behavior": 0.15,
    "inherit_yield": 18.0,
    "ctc_yield": 8.0,
    "coop_full": 24.0,
    "growth_pct": 0.9,
    "downstream_pct": 0.5,
    "admin_pct": 0.2,
    "deficit_allow": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "transition": [
      8.5,
      8.5,
      8.5,
      8.5,
      8.5,
      0,
      0,
      0,
      0,
      0
    ],
    "wealth_exempt": 10000000,
    "land_base": 8200.0,
    "land_rate": 0.006,
    "land_exempt": 3000000,
    "land_leakage": 0.12,
    "ftt_yield": 9.0
  }
};
