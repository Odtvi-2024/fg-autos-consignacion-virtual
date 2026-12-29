/* ==========================================================================
   FG AUTOS — Base de Datos de Mercado Chile (Marcas, Modelos y Versiones)
   ========================================================================== */

window.FG_CONFIG = {
  brandName: 'FG AUTOS',
  clientName: 'Francisco Javier González Catalán',
  tagline: 'Consignación Virtual de Automóviles',
  phoneDisplay: '+56 9 9001 9572',
  whatsappNumber: '56990019572',
  email: 'contacto@fgautos.cl',
  coverage: 'Plataforma 100% Virtual • Atención personalizada con hora agendada',
  hours: 'Lunes a Sábado 09:30 a 18:30 hrs • Domingo con cita previa',
  minYear: 2017,
  maxKm: 100000,
  contractDays: 60
};

// Conexión Supabase (clave pública protegida por reglas RLS en servidor)
window.FG_SUPABASE = {
  url: 'https://zfyxgdozsopyvmryazrs.supabase.co',
  anonKey: 'sb_publishable_5xuccJvsXd3NaUOHq9q1Tw_a0ngRUC8',
  photoBucket: 'vehicle-photos'
};

// Márgenes por tramo configurables desde el Panel de Francisco
window.FG_DEFAULT_MARGINS = {
  tier1Max: 10000000, tier1Pct: 10, tier1MinClp: 850000,
  tier2Max: 20000000, tier2Pct: 8,
  tier3Max: 35000000, tier3Pct: 6.5,
  tier4Pct: 5.5
};

// Helper compacto para declarar versiones reales en Chile con factor de equipamiento y transmisión
function v(name, transmission, factor) {
  return { name, transmission, factor };
}

// Catálogo estructurado de marcas (Chinas + Tradicionales + Premium), modelos y versiones reales en Chile
// ref2024: precio promedio referencial de mercado usado (CLP) para unidad año 2024 ~25.000 km
window.FG_VEHICLE_CATALOG = {
  // ==================== MARCAS CHINAS ====================
  'Chery': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'Tiggo 2', category: 'SUV', fuel: 'Bencina', ref2024: 9200000, versions: [
        v('1.5 GL MT', 'Mecánica', 0.94), v('1.5 GLS MT', 'Mecánica', 1.00), v('1.5 GLS AT', 'Automática', 1.06)
      ]},
      { name: 'Tiggo 2 Pro', category: 'SUV', fuel: 'Bencina', ref2024: 10800000, versions: [
        v('1.5 GLS MT', 'Mecánica', 0.95), v('1.5 GLS CVT', 'Automática', 1.02), v('1.0T GLX CVT', 'Automática', 1.09)
      ]},
      { name: 'Tiggo 3', category: 'SUV', fuel: 'Bencina', ref2024: 10200000, versions: [
        v('1.5 GL MT', 'Mecánica', 0.95), v('1.5 GLS MT', 'Mecánica', 1.00), v('1.5 GLX CVT', 'Automática', 1.07)
      ]},
      { name: 'Tiggo 7 Pro', category: 'SUV', fuel: 'Bencina', ref2024: 14600000, versions: [
        v('1.5T GLS CVT', 'Automática', 0.95), v('1.5T GLX CVT', 'Automática', 1.02), v('1.5T Max DCT', 'Automática', 1.08), v('1.5T Pro Hybrid', 'Automática', 1.13)
      ]},
      { name: 'Tiggo 8', category: 'SUV', fuel: 'Bencina', ref2024: 15800000, versions: [
        v('1.5T GLS MT', 'Mecánica', 0.93), v('1.5T GLS DCT', 'Automática', 1.00), v('1.5T GLX DCT', 'Automática', 1.07)
      ]},
      { name: 'Tiggo 8 Pro', category: 'SUV', fuel: 'Bencina', ref2024: 18900000, versions: [
        v('1.6T GLX DCT', 'Automática', 0.98), v('1.6T Luxury DCT', 'Automática', 1.04), v('2.0T Max AWD DCT', 'Automática', 1.11)
      ]}
    ]
  },
  'MG': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'MG3', category: 'Hatchback', fuel: 'Bencina', ref2024: 9000000, versions: [
        v('1.5 STD MT', 'Mecánica', 0.93), v('1.5 COM MT', 'Mecánica', 1.00), v('1.5 DLX AT', 'Automática', 1.07), v('1.5 Hybrid+ AT', 'Automática', 1.18)
      ]},
      { name: 'MG5', category: 'Sedán', fuel: 'Bencina', ref2024: 10200000, versions: [
        v('1.5 STD MT', 'Mecánica', 0.93), v('1.5 COM MT', 'Mecánica', 0.99), v('1.5 COM CVT', 'Automática', 1.04), v('1.5 DLX CVT', 'Automática', 1.09)
      ]},
      { name: 'ZS', category: 'SUV', fuel: 'Bencina', ref2024: 11800000, versions: [
        v('1.5 STD MT', 'Mecánica', 0.92), v('1.5 COM MT', 'Mecánica', 0.98), v('1.5 COM AT', 'Automática', 1.03), v('1.5 DLX AT', 'Automática', 1.08), v('1.3T Trophy AT', 'Automática', 1.13)
      ]},
      { name: 'ZS EV', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 17900000, versions: [
        v('COM Eléctrico 51 kWh', 'Automática', 0.96), v('DLX Eléctrico Long Range', 'Automática', 1.07)
      ]},
      { name: 'HS', category: 'SUV', fuel: 'Bencina', ref2024: 15200000, versions: [
        v('1.5T COM MT', 'Mecánica', 0.93), v('1.5T COM DCT', 'Automática', 1.00), v('1.5T DLX DCT', 'Automática', 1.07), v('2.0T Trophy AWD DCT', 'Automática', 1.13)
      ]},
      { name: 'RX5', category: 'SUV', fuel: 'Bencina', ref2024: 13600000, versions: [
        v('1.5T COM MT', 'Mecánica', 0.92), v('1.5T COM DCT', 'Automática', 0.97), v('1.5T DLX DCT', 'Automática', 1.04)
      ]},
      { name: 'One', category: 'SUV', fuel: 'Bencina', ref2024: 16200000, versions: [
        v('1.5T COM CVT', 'Automática', 0.96), v('1.5T DLX CVT', 'Automática', 1.05)
      ]}
    ]
  },
  'Haval': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'Jolion', category: 'SUV', fuel: 'Bencina', ref2024: 13900000, versions: [
        v('1.5T Active MT', 'Mecánica', 0.92), v('1.5T Elite DCT', 'Automática', 1.00), v('1.5T Deluxe DCT', 'Automática', 1.07), v('1.5T Pro Deluxe DCT', 'Automática', 1.11)
      ]},
      { name: 'Jolion Hybrid', category: 'Híbrido', fuel: 'Híbrido', ref2024: 17400000, versions: [
        v('1.5 HEV Elite DHT', 'Automática', 0.97), v('1.5 HEV Deluxe DHT', 'Automática', 1.05)
      ]},
      { name: 'H6', category: 'SUV', fuel: 'Bencina', ref2024: 17500000, versions: [
        v('2.0T Active DCT', 'Automática', 0.94), v('2.0T Elite 2WD DCT', 'Automática', 1.00), v('2.0T Deluxe 2WD DCT', 'Automática', 1.06), v('2.0T Deluxe 4WD DCT', 'Automática', 1.12)
      ]},
      { name: 'H6 Hybrid', category: 'Híbrido', fuel: 'Híbrido', ref2024: 21400000, versions: [
        v('1.5T HEV Elite DHT', 'Automática', 0.96), v('1.5T HEV Deluxe DHT', 'Automática', 1.05)
      ]},
      { name: 'Dargo', category: 'SUV', fuel: 'Bencina', ref2024: 19900000, versions: [
        v('2.0T Elite 2WD DCT', 'Automática', 0.95), v('2.0T Deluxe 4WD DCT', 'Automática', 1.07)
      ]}
    ]
  },
  'Changan': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'CS15', category: 'SUV', fuel: 'Bencina', ref2024: 9900000, versions: [
        v('1.5 Comfort MT', 'Mecánica', 0.94), v('1.5 Luxury MT', 'Mecánica', 1.00), v('1.5 Elite DCT', 'Automática', 1.07)
      ]},
      { name: 'CS35 Plus', category: 'SUV', fuel: 'Bencina', ref2024: 12600000, versions: [
        v('1.6 Comfort MT', 'Mecánica', 0.93), v('1.4T Luxury DCT', 'Automática', 1.02), v('1.4T Elite DCT', 'Automática', 1.08)
      ]},
      { name: 'CS55 Plus', category: 'SUV', fuel: 'Bencina', ref2024: 15400000, versions: [
        v('1.5T Luxury DCT', 'Automática', 0.96), v('1.5T Elite DCT', 'Automática', 1.03), v('1.5T Limited DCT', 'Automática', 1.09)
      ]},
      { name: 'UNI-T', category: 'SUV', fuel: 'Bencina', ref2024: 17900000, versions: [
        v('1.5T Elite DCT', 'Automática', 0.97), v('1.5T Limited DCT', 'Automática', 1.06)
      ]},
      { name: 'Hunter', category: 'Camioneta', fuel: 'Diésel', ref2024: 17200000, versions: [
        v('1.9T Comfort 4x2 MT', 'Mecánica', 0.92), v('1.9T Luxury 4x4 MT', 'Mecánica', 1.02), v('1.9T Elite 4x4 AT', 'Automática', 1.09)
      ]}
    ]
  },
  'BYD': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'Dolphin Mini', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 14900000, versions: [
        v('GL 300 km', 'Automática', 0.96), v('GS 380 km', 'Automática', 1.06)
      ]},
      { name: 'Dolphin', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 18900000, versions: [
        v('GL 405 km', 'Automática', 0.97), v('GS Plus 490 km', 'Automática', 1.07)
      ]},
      { name: 'Yuan Plus', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 23500000, versions: [
        v('GL 410 km', 'Automática', 0.96), v('GS 480 km', 'Automática', 1.06)
      ]},
      { name: 'Song Plus DM-i', category: 'Híbrido', fuel: 'Híbrido', ref2024: 26800000, versions: [
        v('1.5 PHEV GS', 'Automática', 0.98), v('1.5 PHEV Luxury', 'Automática', 1.06)
      ]},
      { name: 'Seal', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 31500000, versions: [
        v('RWD 570 km', 'Automática', 0.95), v('AWD Performance 520 km', 'Automática', 1.10)
      ]}
    ]
  },
  'Omoda': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'C5', category: 'SUV', fuel: 'Bencina', ref2024: 16800000, versions: [
        v('1.5T Comfort CVT', 'Automática', 0.94), v('1.5T Luxury CVT', 'Automática', 1.02), v('1.6T Prestige AWD DCT', 'Automática', 1.12)
      ]},
      { name: 'E5', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 24500000, versions: [
        v('EV Comfort 61 kWh', 'Automática', 0.96), v('EV Luxury 61 kWh', 'Automática', 1.06)
      ]}
    ]
  },
  'Jaecoo': {
    origin: 'China',
    demand: 'Media-Alta',
    models: [
      { name: 'J7', category: 'SUV', fuel: 'Bencina', ref2024: 21400000, versions: [
        v('1.6T Inspire 2WD DCT', 'Automática', 0.95), v('1.6T Luxury 2WD DCT', 'Automática', 1.02), v('1.6T Exclusive AWD DCT', 'Automática', 1.10)
      ]},
      { name: 'J8', category: 'SUV', fuel: 'Bencina', ref2024: 27900000, versions: [
        v('2.0T Luxury AWD DCT', 'Automática', 0.98), v('2.0T Exclusive AWD DCT', 'Automática', 1.07)
      ]}
    ]
  },
  'JAC': {
    origin: 'China',
    demand: 'Media-Alta',
    models: [
      { name: 'JS2', category: 'SUV', fuel: 'Bencina', ref2024: 9400000, versions: [
        v('1.5 Comfort MT', 'Mecánica', 0.94), v('1.5 Smart MT', 'Mecánica', 1.00), v('1.5 Advance CVT', 'Automática', 1.07)
      ]},
      { name: 'JS3', category: 'SUV', fuel: 'Bencina', ref2024: 10800000, versions: [
        v('1.6 Comfort MT', 'Mecánica', 0.95), v('1.6 Smart MT', 'Mecánica', 1.00), v('1.6 Advance CVT', 'Automática', 1.07)
      ]},
      { name: 'JS4', category: 'SUV', fuel: 'Bencina', ref2024: 12400000, versions: [
        v('1.6 Comfort MT', 'Mecánica', 0.94), v('1.5T Smart MT', 'Mecánica', 1.00), v('1.5T Advance CVT', 'Automática', 1.07)
      ]},
      { name: 'JS6', category: 'SUV', fuel: 'Bencina', ref2024: 14900000, versions: [
        v('1.5T Comfort DCT', 'Automática', 0.96), v('1.5T Advance DCT', 'Automática', 1.05)
      ]},
      { name: 'T8', category: 'Camioneta', fuel: 'Diésel', ref2024: 15200000, versions: [
        v('2.0T Comfort 4x2 MT', 'Mecánica', 0.92), v('2.0T Advance 4x4 MT', 'Mecánica', 1.03), v('2.0T Pro 4x4 AT', 'Automática', 1.09)
      ]}
    ]
  },
  'Jetour': {
    origin: 'China',
    demand: 'Media-Alta',
    models: [
      { name: 'X70', category: 'SUV', fuel: 'Bencina', ref2024: 13500000, versions: [
        v('1.5T GL MT', 'Mecánica', 0.93), v('1.5T GLS MT', 'Mecánica', 0.99), v('1.5T GLX AT', 'Automática', 1.07)
      ]},
      { name: 'X70 Plus', category: 'SUV', fuel: 'Bencina', ref2024: 15800000, versions: [
        v('1.5T GLS DCT', 'Automática', 0.96), v('1.6T Limited DCT', 'Automática', 1.07)
      ]},
      { name: 'Dashing', category: 'SUV', fuel: 'Bencina', ref2024: 16400000, versions: [
        v('1.5T Comfort DCT', 'Automática', 0.96), v('1.6T Limited DCT', 'Automática', 1.07)
      ]}
    ]
  },
  'GWM': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'Poer', category: 'Camioneta', fuel: 'Diésel', ref2024: 18400000, versions: [
        v('2.0T Elite 4x2 MT', 'Mecánica', 0.91), v('2.0T Elite 4x4 MT', 'Mecánica', 1.00), v('2.0T Deluxe 4x4 AT', 'Automática', 1.09), v('2.0T Plus 4x4 AT', 'Automática', 1.14)
      ]},
      { name: 'Wingle 7', category: 'Camioneta', fuel: 'Diésel', ref2024: 13500000, versions: [
        v('2.0T 4x2 MT', 'Mecánica', 0.93), v('2.0T 4x4 Deluxe MT', 'Mecánica', 1.05)
      ]},
      { name: 'Ora 03', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 18200000, versions: [
        v('310 km Deluxe', 'Automática', 0.95), v('400 km GT', 'Automática', 1.08)
      ]}
    ]
  },
  'Geely': {
    origin: 'China',
    demand: 'Media-Alta',
    models: [
      { name: 'Coolray', category: 'SUV', fuel: 'Bencina', ref2024: 14400000, versions: [
        v('1.5T Comfort DCT', 'Automática', 0.94), v('1.5T Exclusive DCT', 'Automática', 1.02), v('1.5T Sport Plus DCT', 'Automática', 1.08)
      ]},
      { name: 'Azkarra', category: 'SUV', fuel: 'Híbrido', ref2024: 16900000, versions: [
        v('1.5T 2WD AT', 'Automática', 0.95), v('1.5T MHEV 4WD DCT', 'Automática', 1.07)
      ]},
      { name: 'Starray', category: 'SUV', fuel: 'Bencina', ref2024: 19200000, versions: [
        v('1.5T Comfort DCT', 'Automática', 0.95), v('2.0T Exclusive DCT', 'Automática', 1.08)
      ]}
    ]
  },
  'Maxus': {
    origin: 'China',
    demand: 'Alta',
    models: [
      { name: 'T60', category: 'Camioneta', fuel: 'Diésel', ref2024: 15600000, versions: [
        v('2.0T DX 4x2 MT', 'Mecánica', 0.91), v('2.0T DX 4x4 MT', 'Mecánica', 1.00), v('2.0T GLX 4x4 AT', 'Automática', 1.09)
      ]},
      { name: 'T90', category: 'Camioneta', fuel: 'Diésel', ref2024: 20400000, versions: [
        v('2.0 Bi-Turbo 4x4 MT', 'Mecánica', 0.95), v('2.0 Bi-Turbo 4x4 AT', 'Automática', 1.06)
      ]},
      { name: 'D60', category: 'SUV', fuel: 'Bencina', ref2024: 14500000, versions: [
        v('1.5T Elite DCT', 'Automática', 0.96), v('1.5T Luxury DCT', 'Automática', 1.05)
      ]}
    ]
  },
  'DFSK': {
    origin: 'China',
    demand: 'Media',
    models: [
      { name: 'Glory 500', category: 'SUV', fuel: 'Bencina', ref2024: 10200000, versions: [
        v('1.5 Comfort MT', 'Mecánica', 0.95), v('1.5 Luxury CVT', 'Automática', 1.06)
      ]},
      { name: 'Glory 560', category: 'SUV', fuel: 'Bencina', ref2024: 11800000, versions: [
        v('1.8 Comfort MT', 'Mecánica', 0.95), v('1.8 Luxury CVT', 'Automática', 1.06)
      ]},
      { name: 'Glory 580', category: 'SUV', fuel: 'Bencina', ref2024: 13200000, versions: [
        v('1.8 Comfort MT', 'Mecánica', 0.94), v('1.5T Luxury CVT', 'Automática', 1.07)
      ]}
    ]
  },

  // ==================== MARCAS TRADICIONALES ====================
  'Toyota': {
    origin: 'Tradicional',
    demand: 'Muy Alta',
    models: [
      { name: 'Yaris', category: 'Sedán', fuel: 'Bencina', ref2024: 13800000, versions: [
        v('1.5 XLi MT', 'Mecánica', 0.94), v('1.5 GLi MT', 'Mecánica', 1.00), v('1.5 GLi CVT', 'Automática', 1.07), v('1.5 Sport CVT', 'Automática', 1.11)
      ]},
      { name: 'Corolla', category: 'Sedán', fuel: 'Bencina', ref2024: 17500000, versions: [
        v('1.6 LE MT', 'Mecánica', 0.93), v('2.0 XEi CVT', 'Automática', 1.02), v('1.8 SEG Hybrid e-CVT', 'Automática', 1.14)
      ]},
      { name: 'Corolla Cross', category: 'SUV', fuel: 'Híbrido', ref2024: 22900000, versions: [
        v('2.0 XLi CVT', 'Automática', 0.93), v('2.0 XEi CVT', 'Automática', 1.00), v('1.8 XEi Hybrid e-CVT', 'Automática', 1.07), v('1.8 SEG Hybrid e-CVT', 'Automática', 1.13)
      ]},
      { name: 'RAV4', category: 'SUV', fuel: 'Bencina', ref2024: 24800000, versions: [
        v('2.0 LE 4x2 MT', 'Mecánica', 0.91), v('2.0 XLE 4x2 CVT', 'Automática', 1.00), v('2.0 XLE 4x4 CVT', 'Automática', 1.07), v('2.5 Limited 4x4 AT', 'Automática', 1.14)
      ]},
      { name: 'RAV4 Hybrid', category: 'Híbrido', fuel: 'Híbrido', ref2024: 28900000, versions: [
        v('2.5 LE Hybrid 4x2 e-CVT', 'Automática', 0.94), v('2.5 XLE Hybrid 4x4 e-CVT', 'Automática', 1.02), v('2.5 Limited Hybrid 4x4 e-CVT', 'Automática', 1.10)
      ]},
      { name: 'Hilux', category: 'Camioneta', fuel: 'Diésel', ref2024: 29500000, versions: [
        v('2.4 DX 4x2 MT', 'Mecánica', 0.88), v('2.4 DX 4x4 MT', 'Mecánica', 0.97), v('2.4 SR 4x4 MT', 'Mecánica', 1.04), v('2.8 SRV 4x4 AT', 'Automática', 1.15)
      ]},
      { name: 'Fortuner', category: 'SUV', fuel: 'Diésel', ref2024: 34500000, versions: [
        v('2.4 SR 4x2 AT', 'Automática', 0.93), v('2.8 SRV 4x4 AT', 'Automática', 1.06), v('2.8 Diamond 4x4 AT', 'Automática', 1.14)
      ]}
    ]
  },
  'Mazda': {
    origin: 'Tradicional',
    demand: 'Muy Alta',
    models: [
      { name: 'Mazda 2', category: 'Hatchback', fuel: 'Bencina', ref2024: 13400000, versions: [
        v('1.5 S MT', 'Mecánica', 0.93), v('1.5 V MT', 'Mecánica', 0.99), v('1.5 V AT', 'Automática', 1.04), v('1.5 GT AT', 'Automática', 1.10)
      ]},
      { name: 'Mazda 3', category: 'Sedán', fuel: 'Bencina', ref2024: 17900000, versions: [
        v('2.0 S MT', 'Mecánica', 0.92), v('2.0 V AT', 'Automática', 1.00), v('2.0 GT AT', 'Automática', 1.07), v('2.5 GTX AWD AT', 'Automática', 1.15)
      ]},
      { name: 'CX-3', category: 'SUV', fuel: 'Bencina', ref2024: 16200000, versions: [
        v('2.0 R 2WD MT', 'Mecánica', 0.93), v('2.0 R 2WD AT', 'Automática', 1.00), v('2.0 GT AWD AT', 'Automática', 1.09)
      ]},
      { name: 'CX-30', category: 'SUV', fuel: 'Bencina', ref2024: 18900000, versions: [
        v('2.0 R 2WD MT', 'Mecánica', 0.92), v('2.0 R 2WD AT', 'Automática', 1.00), v('2.0 High 2WD AT', 'Automática', 1.06), v('2.5 GTX AWD AT', 'Automática', 1.14)
      ]},
      { name: 'CX-5', category: 'SUV', fuel: 'Bencina', ref2024: 22400000, versions: [
        v('2.0 R 2WD AT', 'Automática', 0.95), v('2.0 R AWD AT', 'Automática', 1.02), v('2.0 High AWD AT', 'Automática', 1.08), v('2.5 Signature Turbo AWD AT', 'Automática', 1.17)
      ]},
      { name: 'CX-9', category: 'SUV', fuel: 'Bencina', ref2024: 30500000, versions: [
        v('2.5T GT 2WD AT', 'Automática', 0.95), v('2.5T GTX AWD AT', 'Automática', 1.04), v('2.5T Signature AWD AT', 'Automática', 1.11)
      ]}
    ]
  },
  'Suzuki': {
    origin: 'Tradicional',
    demand: 'Muy Alta',
    models: [
      { name: 'Swift', category: 'Hatchback', fuel: 'Bencina', ref2024: 12200000, versions: [
        v('1.2 GL MT', 'Mecánica', 0.93), v('1.2 GLX MT', 'Mecánica', 1.00), v('1.2 GLX CVT', 'Automática', 1.06), v('1.4T Sport MT/AT', 'Mecánica', 1.16)
      ]},
      { name: 'Baleno', category: 'Hatchback', fuel: 'Bencina', ref2024: 12900000, versions: [
        v('1.5 GLS MT', 'Mecánica', 0.95), v('1.5 GLS AT', 'Automática', 1.02), v('1.5 GLX AT', 'Automática', 1.08)
      ]},
      { name: 'Fronx', category: 'SUV', fuel: 'Híbrido', ref2024: 15800000, versions: [
        v('1.5 GL Hybrid MT', 'Mecánica', 0.94), v('1.5 GLX Hybrid AT', 'Automática', 1.06)
      ]},
      { name: 'Vitara', category: 'SUV', fuel: 'Bencina', ref2024: 16400000, versions: [
        v('1.6 GLS 4x2 MT', 'Mecánica', 0.92), v('1.6 GLX 4x2 AT', 'Automática', 1.00), v('1.4T Boosterjet AllGrip AT', 'Automática', 1.12)
      ]},
      { name: 'Grand Vitara', category: 'SUV', fuel: 'Híbrido', ref2024: 18900000, versions: [
        v('1.5 GL Hybrid 2WD MT', 'Mecánica', 0.93), v('1.5 GLX Hybrid 2WD AT', 'Automática', 1.02), v('1.5 GLX Hybrid AllGrip AT', 'Automática', 1.10)
      ]},
      { name: 'Jimny', category: 'SUV', fuel: 'Bencina', ref2024: 17500000, versions: [
        v('1.5 GL 4x4 MT (3P)', 'Mecánica', 0.94), v('1.5 GLX 4x4 AT (3P)', 'Automática', 1.03), v('1.5 GLX 4x4 AT (5P)', 'Automática', 1.12)
      ]}
    ]
  },
  'Hyundai': {
    origin: 'Tradicional',
    demand: 'Muy Alta',
    models: [
      { name: 'Grand i10', category: 'Hatchback', fuel: 'Bencina', ref2024: 10500000, versions: [
        v('1.0 Plus MT', 'Mecánica', 0.93), v('1.2 Value MT', 'Mecánica', 1.00), v('1.2 Value AT', 'Automática', 1.07)
      ]},
      { name: 'Accent', category: 'Sedán', fuel: 'Bencina', ref2024: 12900000, versions: [
        v('1.5 Plus MT', 'Mecánica', 0.94), v('1.5 Value MT', 'Mecánica', 1.00), v('1.5 Design IVT', 'Automática', 1.08)
      ]},
      { name: 'Venue', category: 'SUV', fuel: 'Bencina', ref2024: 14500000, versions: [
        v('1.6 Plus MT', 'Mecánica', 0.94), v('1.6 Value AT', 'Automática', 1.02), v('1.6 Design AT', 'Automática', 1.08)
      ]},
      { name: 'Creta', category: 'SUV', fuel: 'Bencina', ref2024: 16800000, versions: [
        v('1.5 Plus MT', 'Mecánica', 0.93), v('1.5 Value IVT', 'Automática', 1.01), v('1.5 Design IVT', 'Automática', 1.07), v('1.4T Limited DCT', 'Automática', 1.14)
      ]},
      { name: 'Tucson', category: 'SUV', fuel: 'Bencina', ref2024: 22900000, versions: [
        v('2.0 Plus MT', 'Mecánica', 0.92), v('2.0 Plus AT', 'Automática', 0.99), v('2.0 Design AT', 'Automática', 1.06), v('1.6T Limited AWD DCT', 'Automática', 1.15)
      ]},
      { name: 'Santa Fe', category: 'SUV', fuel: 'Bencina', ref2024: 29800000, versions: [
        v('2.5 Plus 2WD AT', 'Automática', 0.94), v('2.5 Design AWD AT', 'Automática', 1.04), v('2.2D Limited AWD DCT', 'Automática', 1.13)
      ]}
    ]
  },
  'Kia': {
    origin: 'Tradicional',
    demand: 'Muy Alta',
    models: [
      { name: 'Morning', category: 'Hatchback', fuel: 'Bencina', ref2024: 10400000, versions: [
        v('1.0 EX MT', 'Mecánica', 0.94), v('1.2 EX Full MT', 'Mecánica', 1.00), v('1.2 EX Full AT', 'Automática', 1.07), v('1.2 GT-Line AT', 'Automática', 1.12)
      ]},
      { name: 'Soluto', category: 'Sedán', fuel: 'Bencina', ref2024: 11200000, versions: [
        v('1.4 EX MT', 'Mecánica', 0.95), v('1.4 EX Full MT', 'Mecánica', 1.00), v('1.4 EX AT', 'Automática', 1.06)
      ]},
      { name: 'Rio', category: 'Hatchback', fuel: 'Bencina', ref2024: 13200000, versions: [
        v('1.4 EX MT', 'Mecánica', 0.95), v('1.4 EX Full MT', 'Mecánica', 1.00), v('1.4 EX Full AT', 'Automática', 1.07)
      ]},
      { name: 'Sonet', category: 'SUV', fuel: 'Bencina', ref2024: 14800000, versions: [
        v('1.5 EX MT', 'Mecánica', 0.94), v('1.5 EX CVT', 'Automática', 1.02), v('1.5 EX Full CVT', 'Automática', 1.08)
      ]},
      { name: 'Seltos', category: 'SUV', fuel: 'Bencina', ref2024: 17600000, versions: [
        v('1.5 EX MT', 'Mecánica', 0.93), v('1.5 EX CVT', 'Automática', 1.01), v('1.5 EX Full CVT', 'Automática', 1.07), v('1.4T GT-Line DCT', 'Automática', 1.14)
      ]},
      { name: 'Sportage', category: 'SUV', fuel: 'Bencina', ref2024: 23500000, versions: [
        v('2.0 EX MT', 'Mecánica', 0.92), v('2.0 EX AT', 'Automática', 1.00), v('2.0 EX Full AT', 'Automática', 1.07), v('2.0 X-Line AWD AT', 'Automática', 1.14)
      ]},
      { name: 'Sorento', category: 'SUV', fuel: 'Diésel', ref2024: 31500000, versions: [
        v('2.5 EX 2WD AT', 'Automática', 0.94), v('2.2D EX Full AWD DCT', 'Automática', 1.06), v('2.2D Limited AWD DCT', 'Automática', 1.13)
      ]}
    ]
  },
  'Nissan': {
    origin: 'Tradicional',
    demand: 'Alta',
    models: [
      { name: 'Versa', category: 'Sedán', fuel: 'Bencina', ref2024: 12800000, versions: [
        v('1.6 Sense MT', 'Mecánica', 0.93), v('1.6 Advance MT', 'Mecánica', 0.99), v('1.6 Advance CVT', 'Automática', 1.04), v('1.6 Exclusive CVT', 'Automática', 1.10)
      ]},
      { name: 'Sentra', category: 'Sedán', fuel: 'Bencina', ref2024: 16900000, versions: [
        v('2.0 Sense MT', 'Mecánica', 0.93), v('2.0 Advance CVT', 'Automática', 1.01), v('2.0 Exclusive CVT', 'Automática', 1.08), v('2.0 SR CVT', 'Automática', 1.12)
      ]},
      { name: 'Kicks', category: 'SUV', fuel: 'Bencina', ref2024: 16200000, versions: [
        v('1.6 Sense MT', 'Mecánica', 0.92), v('1.6 Advance CVT', 'Automática', 1.01), v('1.6 Exclusive CVT', 'Automática', 1.08), v('e-POWER Exclusive', 'Automática', 1.18)
      ]},
      { name: 'Qashqai', category: 'SUV', fuel: 'Bencina', ref2024: 21500000, versions: [
        v('1.3T Sense MT', 'Mecánica', 0.92), v('1.3T Advance CVT', 'Automática', 1.01), v('1.3T Exclusive AWD CVT', 'Automática', 1.10)
      ]},
      { name: 'X-Trail', category: 'SUV', fuel: 'Bencina', ref2024: 25900000, versions: [
        v('2.5 Sense 2WD CVT', 'Automática', 0.93), v('2.5 Advance 4WD CVT', 'Automática', 1.03), v('e-POWER Exclusive AWD', 'Automática', 1.14)
      ]},
      { name: 'Navara', category: 'Camioneta', fuel: 'Diésel', ref2024: 24200000, versions: [
        v('2.3T S 4x2 MT', 'Mecánica', 0.90), v('2.3T SE 4x4 MT', 'Mecánica', 1.00), v('2.3 Bi-Turbo LE 4x4 AT', 'Automática', 1.10), v('PRO-4X 4x4 AT', 'Automática', 1.16)
      ]}
    ]
  },
  'Peugeot': {
    origin: 'Tradicional',
    demand: 'Alta',
    models: [
      { name: '208', category: 'Hatchback', fuel: 'Bencina', ref2024: 14900000, versions: [
        v('1.2 Active MT', 'Mecánica', 0.93), v('1.2T Allure AT', 'Automática', 1.02), v('1.2T GT AT', 'Automática', 1.10)
      ]},
      { name: '2008', category: 'SUV', fuel: 'Bencina', ref2024: 18900000, versions: [
        v('1.2T Active MT', 'Mecánica', 0.92), v('1.2T Allure AT', 'Automática', 1.01), v('1.5 BlueHDi Allure AT', 'Automática', 1.06), v('1.2T GT AT', 'Automática', 1.11)
      ]},
      { name: '3008', category: 'SUV', fuel: 'Diésel', ref2024: 23800000, versions: [
        v('1.2T Active AT', 'Automática', 0.94), v('1.5 BlueHDi Allure AT', 'Automática', 1.02), v('1.6T GT AT', 'Automática', 1.10)
      ]},
      { name: '5008', category: 'SUV', fuel: 'Diésel', ref2024: 26900000, versions: [
        v('1.5 BlueHDi Allure AT', 'Automática', 0.97), v('1.6T GT AT', 'Automática', 1.08)
      ]}
    ]
  },
  'Subaru': {
    origin: 'Tradicional',
    demand: 'Muy Alta',
    models: [
      { name: 'Impreza', category: 'Hatchback', fuel: 'Bencina', ref2024: 17500000, versions: [
        v('2.0i AWD CVT', 'Automática', 0.96), v('2.0i Dynamic AWD CVT', 'Automática', 1.04)
      ]},
      { name: 'Crosstrek', category: 'SUV', fuel: 'Bencina', ref2024: 22800000, versions: [
        v('2.0i AWD CVT', 'Automática', 0.95), v('2.0i Dynamic EyeSight CVT', 'Automática', 1.02), v('2.0i Touring Hybrid AWD', 'Automática', 1.11)
      ]},
      { name: 'Forester', category: 'SUV', fuel: 'Bencina', ref2024: 25900000, versions: [
        v('2.0i AWD CVT', 'Automática', 0.94), v('2.0i Dynamic EyeSight', 'Automática', 1.02), v('2.5i Touring EyeSight', 'Automática', 1.10), v('2.0i e-Boxer Hybrid', 'Automática', 1.13)
      ]},
      { name: 'Outback', category: 'SUV', fuel: 'Bencina', ref2024: 30500000, versions: [
        v('2.5i Field AWD CVT', 'Automática', 0.97), v('2.5i Touring EyeSight', 'Automática', 1.06)
      ]}
    ]
  },
  'Volkswagen': {
    origin: 'Tradicional',
    demand: 'Alta',
    models: [
      { name: 'Polo', category: 'Hatchback', fuel: 'Bencina', ref2024: 14200000, versions: [
        v('1.6 Track MT', 'Mecánica', 0.92), v('1.0 TSI Comfortline AT', 'Automática', 1.02), v('1.0 TSI Highline AT', 'Automática', 1.09)
      ]},
      { name: 'Nivus', category: 'SUV', fuel: 'Bencina', ref2024: 16900000, versions: [
        v('1.0 TSI Comfortline AT', 'Automática', 0.96), v('1.0 TSI Highline AT', 'Automática', 1.06)
      ]},
      { name: 'T-Cross', category: 'SUV', fuel: 'Bencina', ref2024: 18400000, versions: [
        v('1.0 TSI Trendline MT', 'Mecánica', 0.93), v('1.0 TSI Comfortline AT', 'Automática', 1.01), v('1.0 TSI Highline AT', 'Automática', 1.08)
      ]},
      { name: 'Taos', category: 'SUV', fuel: 'Bencina', ref2024: 22900000, versions: [
        v('1.4 TSI Comfortline AT', 'Automática', 0.96), v('1.4 TSI Highline AT', 'Automática', 1.06)
      ]},
      { name: 'Tiguan', category: 'SUV', fuel: 'Bencina', ref2024: 26500000, versions: [
        v('1.4 TSI Life DSG', 'Automática', 0.95), v('2.0 TSI Elegance 4Motion DSG', 'Automática', 1.06), v('2.0 TSI R-Line 4Motion DSG', 'Automática', 1.14)
      ]}
    ]
  },
  'Chevrolet': {
    origin: 'Tradicional',
    demand: 'Alta',
    models: [
      { name: 'Sail', category: 'Sedán', fuel: 'Bencina', ref2024: 9600000, versions: [
        v('1.5 LS MT', 'Mecánica', 0.95), v('1.5 LTZ MT', 'Mecánica', 1.03), v('1.5 LTZ CVT', 'Automática', 1.08)
      ]},
      { name: 'Onix', category: 'Hatchback', fuel: 'Bencina', ref2024: 12400000, versions: [
        v('1.2 LS MT', 'Mecánica', 0.93), v('1.0T LTZ MT', 'Mecánica', 1.00), v('1.0T Premier AT', 'Automática', 1.08), v('1.0T RS MT', 'Mecánica', 1.06)
      ]},
      { name: 'Groove', category: 'SUV', fuel: 'Bencina', ref2024: 13200000, versions: [
        v('1.5 LTZ MT', 'Mecánica', 0.96), v('1.5 Premier MT', 'Mecánica', 1.03), v('1.5 Premier CVT', 'Automática', 1.08)
      ]},
      { name: 'Tracker', category: 'SUV', fuel: 'Bencina', ref2024: 16500000, versions: [
        v('1.2T LTZ MT', 'Mecánica', 0.94), v('1.2T LTZ AT', 'Automática', 1.01), v('1.2T Premier AT', 'Automática', 1.08), v('1.2T RS AT', 'Automática', 1.11)
      ]},
      { name: 'Captiva', category: 'SUV', fuel: 'Bencina', ref2024: 17900000, versions: [
        v('1.5T LT MT', 'Mecánica', 0.93), v('1.5T LTZ CVT', 'Automática', 1.01), v('1.5T Premier CVT (7 pas.)', 'Automática', 1.08)
      ]},
      { name: 'Silverado', category: 'Camioneta', fuel: 'Bencina', ref2024: 39500000, versions: [
        v('5.3 V8 LT Trail Boss 4x4 AT', 'Automática', 0.96), v('5.3 V8 ZR2 4x4 AT', 'Automática', 1.08), v('6.2 V8 High Country 4x4 AT', 'Automática', 1.14)
      ]}
    ]
  },
  'Ford': {
    origin: 'Tradicional',
    demand: 'Alta',
    models: [
      { name: 'Territory', category: 'SUV', fuel: 'Bencina', ref2024: 20500000, versions: [
        v('1.8T Trend DCT', 'Automática', 0.95), v('1.8T Titanium DCT', 'Automática', 1.06)
      ]},
      { name: 'Escape', category: 'SUV', fuel: 'Híbrido', ref2024: 24900000, versions: [
        v('1.5T Active AT', 'Automática', 0.94), v('2.5 Hybrid Titanium AWD e-CVT', 'Automática', 1.08)
      ]},
      { name: 'Bronco Sport', category: 'SUV', fuel: 'Bencina', ref2024: 27900000, versions: [
        v('1.5T Big Bend 4x4 AT', 'Automática', 0.95), v('2.0T Wildtrak 4x4 AT', 'Automática', 1.09)
      ]},
      { name: 'Ranger', category: 'Camioneta', fuel: 'Diésel', ref2024: 29800000, versions: [
        v('2.0T XL 4x4 MT', 'Mecánica', 0.90), v('2.0 Bi-Turbo XLT 4x4 AT', 'Automática', 1.03), v('3.0 V6 Limited 4x4 AT', 'Automática', 1.16)
      ]},
      { name: 'Explorer', category: 'SUV', fuel: 'Bencina', ref2024: 36500000, versions: [
        v('2.3T XLT 4WD AT', 'Automática', 0.94), v('2.3T Limited 4WD AT', 'Automática', 1.04), v('3.0T ST 4WD AT', 'Automática', 1.15)
      ]}
    ]
  },
  'Honda': {
    origin: 'Tradicional',
    demand: 'Muy Alta',
    models: [
      { name: 'City', category: 'Sedán', fuel: 'Bencina', ref2024: 15800000, versions: [
        v('1.5 LX CVT', 'Automática', 0.95), v('1.5 EXL CVT', 'Automática', 1.04), v('1.5 Touring CVT', 'Automática', 1.09)
      ]},
      { name: 'Civic', category: 'Sedán', fuel: 'Bencina', ref2024: 21500000, versions: [
        v('2.0 EX CVT', 'Automática', 0.95), v('1.5T Touring CVT', 'Automática', 1.07), v('2.0 e:HEV Hybrid', 'Automática', 1.13)
      ]},
      { name: 'HR-V', category: 'SUV', fuel: 'Bencina', ref2024: 21800000, versions: [
        v('1.5 LX CVT', 'Automática', 0.95), v('1.5 EXL CVT', 'Automática', 1.04), v('1.5 Touring CVT', 'Automática', 1.10)
      ]},
      { name: 'CR-V', category: 'SUV', fuel: 'Bencina', ref2024: 29500000, versions: [
        v('1.5T EX 2WD CVT', 'Automática', 0.94), v('1.5T EXL AWD CVT', 'Automática', 1.03), v('1.5T Touring AWD CVT', 'Automática', 1.10), v('2.0 e:HEV Hybrid AWD', 'Automática', 1.16)
      ]}
    ]
  },

  // ==================== MARCAS PREMIUM ====================
  'BMW': {
    origin: 'Premium',
    demand: 'Alta',
    models: [
      { name: '118i', category: 'Hatchback', fuel: 'Bencina', ref2024: 26500000, versions: [
        v('1.5T Dynamic AT', 'Automática', 0.95), v('1.5T Sport Line AT', 'Automática', 1.02), v('1.5T M Sport AT', 'Automática', 1.10)
      ]},
      { name: '320i', category: 'Sedán', fuel: 'Bencina', ref2024: 32500000, versions: [
        v('2.0T Executive AT', 'Automática', 0.95), v('2.0T Sport Line AT', 'Automática', 1.02), v('2.0T M Sport AT', 'Automática', 1.11)
      ]},
      { name: 'X1', category: 'SUV', fuel: 'Bencina', ref2024: 33500000, versions: [
        v('sDrive18i Dynamic', 'Automática', 0.94), v('sDrive20i xLine', 'Automática', 1.03), v('xDrive25e M Sport', 'Automática', 1.13)
      ]},
      { name: 'X3', category: 'SUV', fuel: 'Bencina', ref2024: 42500000, versions: [
        v('xDrive20i xLine', 'Automática', 0.95), v('xDrive30i M Sport', 'Automática', 1.06), v('M40i xDrive', 'Automática', 1.18)
      ]},
      { name: 'X5', category: 'SUV', fuel: 'Híbrido', ref2024: 64000000, versions: [
        v('xDrive40i xLine', 'Automática', 0.96), v('xDrive40i M Sport', 'Automática', 1.04), v('xDrive50e PHEV M Sport', 'Automática', 1.12)
      ]}
    ]
  },
  'Mercedes-Benz': {
    origin: 'Premium',
    demand: 'Alta',
    models: [
      { name: 'A200', category: 'Hatchback', fuel: 'Bencina', ref2024: 28500000, versions: [
        v('1.3T Style DCT', 'Automática', 0.95), v('1.3T Progressive DCT', 'Automática', 1.02), v('1.3T AMG Line DCT', 'Automática', 1.10)
      ]},
      { name: 'C200', category: 'Sedán', fuel: 'Bencina', ref2024: 36500000, versions: [
        v('1.5T Avantgarde AT', 'Automática', 0.96), v('1.5T AMG Line AT', 'Automática', 1.08)
      ]},
      { name: 'GLA 200', category: 'SUV', fuel: 'Bencina', ref2024: 34500000, versions: [
        v('1.3T Progressive DCT', 'Automática', 0.97), v('1.3T AMG Line DCT', 'Automática', 1.08)
      ]},
      { name: 'GLC 300', category: 'SUV', fuel: 'Híbrido', ref2024: 49500000, versions: [
        v('2.0T Avantgarde 4MATIC', 'Automática', 0.96), v('2.0T AMG Line 4MATIC', 'Automática', 1.06), v('Coupé AMG Line 4MATIC', 'Automática', 1.12)
      ]}
    ]
  },
  'Audi': {
    origin: 'Premium',
    demand: 'Alta',
    models: [
      { name: 'A3', category: 'Hatchback', fuel: 'Bencina', ref2024: 25500000, versions: [
        v('35 TFSI Attraction S-Tronic', 'Automática', 0.95), v('35 TFSI Advanced S-Tronic', 'Automática', 1.02), v('35 TFSI S Line S-Tronic', 'Automática', 1.10)
      ]},
      { name: 'A4', category: 'Sedán', fuel: 'Bencina', ref2024: 31500000, versions: [
        v('35 TFSI Attraction S-Tronic', 'Automática', 0.95), v('35 TFSI Advanced S-Tronic', 'Automática', 1.02), v('40 TFSI S Line S-Tronic', 'Automática', 1.11)
      ]},
      { name: 'Q2', category: 'SUV', fuel: 'Bencina', ref2024: 24900000, versions: [
        v('35 TFSI Attraction AT', 'Automática', 0.95), v('35 TFSI Advanced AT', 'Automática', 1.02), v('35 TFSI S Line AT', 'Automática', 1.09)
      ]},
      { name: 'Q3', category: 'SUV', fuel: 'Bencina', ref2024: 33500000, versions: [
        v('35 TFSI Attraction S-Tronic', 'Automática', 0.95), v('35 TFSI Advanced S-Tronic', 'Automática', 1.02), v('35 TFSI Sportback S Line', 'Automática', 1.10)
      ]},
      { name: 'Q5', category: 'SUV', fuel: 'Híbrido', ref2024: 46500000, versions: [
        v('45 TFSI Advanced Quattro', 'Automática', 0.96), v('45 TFSI S Line Quattro', 'Automática', 1.05), v('Sportback S Line Quattro', 'Automática', 1.12)
      ]}
    ]
  },
  'Volvo': {
    origin: 'Premium',
    demand: 'Alta',
    models: [
      { name: 'EX30', category: 'Híbrido', fuel: 'Eléctrico', ref2024: 31500000, versions: [
        v('Core Single Motor', 'Automática', 0.94), v('Plus Extended Range', 'Automática', 1.04), v('Ultra Twin Motor Performance', 'Automática', 1.15)
      ]},
      { name: 'XC40', category: 'SUV', fuel: 'Híbrido', ref2024: 32500000, versions: [
        v('B4 Core MHEV', 'Automática', 0.95), v('B4 Plus MHEV', 'Automática', 1.02), v('Recharge Ultimate EV', 'Automática', 1.14)
      ]},
      { name: 'XC60', category: 'SUV', fuel: 'Híbrido', ref2024: 46500000, versions: [
        v('B5 Core AWD', 'Automática', 0.95), v('B5 Plus AWD', 'Automática', 1.02), v('T8 Recharge Ultimate PHEV', 'Automática', 1.16)
      ]}
    ]
  }
};

window.FG_DEFAULT_CONSIGNMENTS = [
  {
    id: 'FG-2026-041',
    brand: 'Mazda',
    model: 'CX-5',
    version: '2.0 R AWD AT',
    category: 'SUV',
    year: 2022,
    km: 38500,
    transmission: 'Automática',
    fuel: 'Bencina',
    color: 'Blanco Perla',
    maintenances: 'Todas en la marca',
    hasLien: false,
    modality: 'Consignación Virtual (A domicilio)',
    guaranteedValue: 18400000,
    publicPrice: 19890000,
    status: 'Publicado',
    stageIndex: 3,
    ownerName: 'Camila Riquelme',
    ownerPhone: '+56 9 7721 4802',
    ownerEmail: 'camila.riquelme@ejemplo.cl',
    commune: 'Providencia',
    daysRemaining: 47,
    views: 684,
    filteredLeads: 19,
    qualifiedBuyers: 4,
    nextVisit: 'Jueves 25 Dic • 16:00 hrs (Cita coordinada con ejecutivo)',
    image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-10'
  },
  {
    id: 'FG-2026-047',
    brand: 'Haval',
    model: 'Jolion',
    version: '1.5T Deluxe DCT',
    category: 'SUV',
    year: 2023,
    km: 26400,
    transmission: 'Automática',
    fuel: 'Bencina',
    color: 'Gris Grafito',
    maintenances: 'Todas en la marca',
    hasLien: false,
    modality: 'Consignación Virtual (A domicilio)',
    guaranteedValue: 13200000,
    publicPrice: 14290000,
    status: 'Publicado',
    stageIndex: 3,
    ownerName: 'Diego Aravena',
    ownerPhone: '+56 9 8521 3040',
    ownerEmail: 'diego.aravena@ejemplo.cl',
    commune: 'Ñuñoa',
    daysRemaining: 52,
    views: 845,
    filteredLeads: 24,
    qualifiedBuyers: 5,
    nextVisit: 'Viernes 26 Dic • 17:00 hrs (Cita coordinada con ejecutivo)',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-15'
  },
  {
    id: 'FG-2026-048',
    brand: 'Chery',
    model: 'Tiggo 7 Pro',
    version: '1.5T GLX CVT',
    category: 'SUV',
    year: 2023,
    km: 29800,
    transmission: 'Automática',
    fuel: 'Bencina',
    color: 'Azul Metálico',
    maintenances: 'Todas en la marca',
    hasLien: false,
    modality: 'Consignación Virtual (Punto seguro)',
    guaranteedValue: 14100000,
    publicPrice: 15290000,
    status: 'Publicado',
    stageIndex: 3,
    ownerName: 'Paula Contreras',
    ownerPhone: '+56 9 6712 8890',
    ownerEmail: 'p.contreras@ejemplo.cl',
    commune: 'Maipú',
    daysRemaining: 55,
    views: 720,
    filteredLeads: 21,
    qualifiedBuyers: 4,
    nextVisit: 'Sábado 27 Dic • 12:00 hrs (Cita coordinada con ejecutivo)',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-18'
  },
  {
    id: 'FG-2026-039',
    brand: 'BMW',
    model: '320i',
    version: '2.0T Sport Line AT',
    category: 'Sedán',
    year: 2021,
    km: 44200,
    transmission: 'Automática',
    fuel: 'Bencina',
    color: 'Gris Grafito',
    maintenances: 'Todas en la marca',
    hasLien: false,
    modality: 'Consignación Virtual (A domicilio)',
    guaranteedValue: 24500000,
    publicPrice: 26190000,
    status: 'Publicado',
    stageIndex: 4,
    ownerName: 'Sebastián Valdés',
    ownerPhone: '+56 9 9123 6450',
    ownerEmail: 's.valdes@ejemplo.cl',
    commune: 'Vitacura',
    daysRemaining: 39,
    views: 912,
    filteredLeads: 27,
    qualifiedBuyers: 6,
    nextVisit: 'Viernes 26 Dic • 11:30 hrs (Cita coordinada con ejecutivo)',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-02'
  },
  {
    id: 'FG-2026-044',
    brand: 'Toyota',
    model: 'RAV4 Hybrid',
    version: '2.5 Limited Hybrid 4x4 e-CVT',
    category: 'Híbrido',
    year: 2023,
    km: 21800,
    transmission: 'Automática',
    fuel: 'Híbrido',
    color: 'Azul Profundo',
    maintenances: 'Todas en la marca',
    hasLien: false,
    modality: 'Consignación Virtual (A domicilio)',
    guaranteedValue: 26200000,
    publicPrice: 27890000,
    status: 'Publicado',
    stageIndex: 3,
    ownerName: 'Rodrigo Fuentes',
    ownerPhone: '+56 9 6410 9201',
    ownerEmail: 'rodrigo.fuentes@ejemplo.cl',
    commune: 'Las Condes',
    daysRemaining: 54,
    views: 1140,
    filteredLeads: 34,
    qualifiedBuyers: 7,
    nextVisit: 'Sábado 27 Dic • 10:30 hrs (Cita coordinada con ejecutivo)',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-17'
  },
  {
    id: 'FG-2026-046',
    brand: 'MG',
    model: 'ZS',
    version: '1.5 COM MT',
    category: 'SUV',
    year: 2022,
    km: 39500,
    transmission: 'Mecánica',
    fuel: 'Bencina',
    color: 'Plata Titanio',
    maintenances: 'Todas en la marca',
    hasLien: false,
    modality: 'Consignación Virtual (Punto seguro)',
    guaranteedValue: 10300000,
    publicPrice: 11290000,
    status: 'Publicado',
    stageIndex: 3,
    ownerName: 'Valentina Muñoz',
    ownerPhone: '+56 9 8231 5541',
    ownerEmail: 'v.munoz@ejemplo.cl',
    commune: 'La Florida',
    daysRemaining: 51,
    views: 615,
    filteredLeads: 18,
    qualifiedBuyers: 4,
    nextVisit: 'Sin visita pendiente',
    image: 'https://images.unsplash.com/photo-1616789916189-3a0d215b6122?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1616789916189-3a0d215b6122?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-14'
  },
  {
    id: 'FG-2026-049',
    brand: 'Omoda',
    model: 'C5',
    version: '1.5T Luxury CVT',
    category: 'SUV',
    year: 2024,
    km: 14200,
    transmission: 'Automática',
    fuel: 'Bencina',
    color: 'Gris Titanio',
    maintenances: 'Todas en la marca',
    hasLien: false,
    modality: 'Consignación Virtual (A domicilio)',
    guaranteedValue: 15200000,
    publicPrice: 16490000,
    status: 'Evaluación Agendada',
    stageIndex: 1,
    ownerName: 'Andrés Herrera',
    ownerPhone: '+56 9 7300 1894',
    ownerEmail: 'aherrera@ejemplo.cl',
    commune: 'Ñuñoa',
    daysRemaining: 60,
    views: 0,
    filteredLeads: 0,
    qualifiedBuyers: 0,
    nextVisit: 'Validación y fotos: Jueves 25 Dic • 10:00 hrs',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-22'
  },
  {
    id: 'FG-2026-051',
    brand: 'Audi',
    model: 'A4',
    version: '35 TFSI Advanced S-Tronic',
    category: 'Sedán',
    year: 2020,
    km: 62000,
    transmission: 'Automática',
    fuel: 'Bencina',
    color: 'Gris Daytona',
    maintenances: 'Taller especializado',
    hasLien: false,
    modality: 'Consignación Virtual (Punto seguro)',
    guaranteedValue: 19200000,
    publicPrice: 20590000,
    status: 'Por Evaluar',
    stageIndex: 0,
    ownerName: 'Matías Silva',
    ownerPhone: '+56 9 9884 3120',
    ownerEmail: 'matias.silva@ejemplo.cl',
    commune: 'La Reina',
    daysRemaining: 60,
    views: 0,
    filteredLeads: 0,
    qualifiedBuyers: 0,
    nextVisit: 'Pendiente agendar evaluación',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-12-23'
  }
];

window.FG_DEFAULT_APPOINTMENTS = [
  {
    id: 'VIS-101',
    vehicleId: 'FG-2026-041',
    vehicleLabel: 'Mazda CX-5 2022',
    buyerName: 'Felipe Castro',
    buyerPhone: '+56 9 8112 3094',
    date: '2026-12-25',
    time: '16:00',
    financing: 'Crédito automotriz',
    status: 'Confirmada'
  },
  {
    id: 'VIS-102',
    vehicleId: 'FG-2026-047',
    vehicleLabel: 'Haval Jolion 2023',
    buyerName: 'Ignacio Morales',
    buyerPhone: '+56 9 7420 8871',
    date: '2026-12-26',
    time: '17:00',
    financing: 'Contado / Transferencia',
    status: 'Por coordinar con dueño'
  }
];

window.FG_FAQS = [
  {
    q: '¿Qué es la consignación virtual de un auto?',
    a: 'Es consignar tu auto sin tener que dejarlo estacionado en una automotora: tú sigues usando tu vehículo normalmente mientras FG Autos lo publica, atiende y filtra a todos los interesados y concreta la venta por ti.'
  },
  {
    q: '¿Cómo funciona la tasación con el Agente IA + Datos de Mercado?',
    a: 'Ingresas los datos de tu auto sin registrarte (marca, modelo, versión exacta, año, kilometraje y mantenciones). Nuestro Agente Tasador cruza referencias del mercado chileno y te muestra tu Valor Asegurado estimado. Solo si aceptas el valor, pasas a subir las fotos.'
  },
  {
    q: '¿Tengo que registrarme o crear cuenta para subir las fotos de mi auto?',
    a: 'No. Primero recibes tu tasación estimativa sin compromiso. Si la aceptas, subes las fotos directamente desde tu celular o computador en el siguiente paso y recibes tu código de seguimiento.'
  },
  {
    q: '¿Puedo seguir usando mi auto mientras está en consignación?',
    a: 'Sí, al 100%. Nuestra plataforma opera en modalidad completamente virtual: nunca tienes que dejar tu auto detenido en una automotora y lo sigues usando en tu día a día.'
  },
  {
    q: '¿Quién responde por mi auto mientras lo sigo usando?',
    a: 'Mientras el vehículo está en tu poder, eres tú quien responde por su cuidado y seguro, dado que lo sigues conduciendo. Durante cada visita coordinada con compradores filtrados, un ejecutivo de FG Autos acompaña todo el proceso.'
  },
  {
    q: '¿Existe un tope de kilómetros mientras lo uso?',
    a: 'Sí. Puedes seguir usando tu vehículo con normalidad siempre que no supere el límite de 100.000 km ni sufra daños que alteren la evaluación inicial registrada en el contrato.'
  },
  {
    q: '¿Dónde ve el auto el comprador interesado?',
    a: 'Coordinamos contigo un punto de encuentro seguro con hora previamente agendada. Nunca publicamos tu dirección particular ni recibes desconocidos: nosotros filtramos primero al comprador y nuestro ejecutivo acompaña la visita.'
  },
  {
    q: '¿Cuánto cobra FG Autos por la consignación virtual?',
    a: 'Nada para el propietario: 0% comisión y sin cargos ocultos durante los 60 días de consignación. Recibes el 100% de tu Valor Asegurado firmado por escrito.'
  },
  {
    q: '¿Qué autos califican para consignación virtual?',
    a: 'Recibimos vehículos de marcas chinas, tradicionales y premium desde el año 2017 en adelante, con hasta 100.000 km, documentación al día y preferentemente con mantenciones al día. No recibimos autos con prenda vigente hasta que sea alzada.'
  },
  {
    q: '¿Cómo gana FG Autos si no cobra comisión al dueño?',
    a: 'Acordamos contigo un Valor Asegurado líquido por escrito que recibes íntegro al venderse. FG Autos añade un margen transparente y escalonado según el valor del auto sobre el precio publicado al comprador.'
  }
];
