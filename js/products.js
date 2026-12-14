/* ============================================================
   SR INDUSTRIES — PRODUCT CATALOGUE DATA
   Prices are ex-GST (GST 18% extra). "charger" = price includes charger.
   All products carry a 2 Year Warranty.
============================================================ */
window.PRODUCT_CATEGORIES = [
  "Lithium Scooter Batteries",
  "E-Rickshaw Batteries",
  "EV Power Systems",
  "LFP Battery Cells",
  "NMC Battery Cells",
  "Battery Chargers",
  "Custom Battery Packs",
];

/* Original SR INDUSTRIES product photographs (optimised WebP).
   img(slug) -> { full, thumb } so cards load the small file and detail pages the large one. */
window.SR_IMG = function (slug) {
  return {
    full: "assets/images/sr/" + slug + ".webp",
    thumb: "assets/images/sr/" + slug + "-thumb.webp",
  };
};

window.WARRANTY_TEXT = "2 Years Warranty (Product + Performance ≥80% capacity retention + Manufacturing & Material Defect coverage)";

window.formatPrice = function (p) {
  if (!p || !p.price) return "Price on enquiry";
  return "₹" + p.price.toLocaleString("en-IN");
};
window.priceNote = function (p) {
  if (!p || !p.price) return "";
  return (p.priceWithCharger ? "with Charger " : "") + "+ GST 18%";
};

window.PRODUCTS = [
  {
    "id": "lsb-60v-32ah",
    "name": "Lithium Scooter Battery 60V 32Ah",
    "category": "Lithium Scooter Batteries",
    "voltage": "60V",
    "capacity": "32Ah",
    "chemistry": "LFP",
    "price": 26000,
    "priceWithCharger": false,
    "description": "SR INDUSTRIES 60V 32Ah LiFePO₄ (LFP) lithium battery for electric scooters. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "Electric Scooters",
      "Two-Wheeler EVs"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "60V",
      "Rated Capacity": "32Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "1.92 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-32ah.webp",
    "thumb": "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-32ah-thumb.webp",
    "imageAlt": "SR INDUSTRIES EV Scooter Lithium Battery 60V 32Ah LiFePO4 (LFP)",
    "imageWidth": 629,
    "imageHeight": 900,
    "gallery": [
      "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-32ah.webp"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "lsb-48v-30ah",
    "name": "Lithium Scooter Battery 48V 30Ah",
    "category": "Lithium Scooter Batteries",
    "voltage": "48V",
    "capacity": "30Ah",
    "chemistry": "LFP",
    "price": 23500,
    "priceWithCharger": false,
    "description": "SR INDUSTRIES 48V 30Ah LiFePO₄ (LFP) lithium battery for electric scooters. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "Electric Scooters",
      "Two-Wheeler EVs"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "48V",
      "Rated Capacity": "30Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/lsb-48v-30ah.jpeg",
    "gallery": [
      "assets/images/products/lsb-48v-30ah.jpeg"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "lsb-60v-40ah",
    "name": "Lithium Scooter Battery 60V 40Ah",
    "category": "Lithium Scooter Batteries",
    "voltage": "60V",
    "capacity": "40Ah",
    "chemistry": "LFP",
    "price": 22000,
    "priceWithCharger": false,
    "description": "SR INDUSTRIES 60V 40Ah LiFePO₄ (LFP) lithium battery for electric scooters. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "Electric Scooters",
      "Two-Wheeler EVs"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "60V",
      "Rated Capacity": "40Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "2.40 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-40ah.webp",
    "thumb": "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-40ah-thumb.webp",
    "imageAlt": "SR INDUSTRIES EV Scooter Lithium Battery 60V 40Ah LiFePO4 (LFP)",
    "imageWidth": 629,
    "imageHeight": 900,
    "gallery": [
      "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-40ah.webp"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "erb-48v-100ah",
    "name": "E-Rickshaw Battery 48V 100Ah",
    "category": "E-Rickshaw Batteries",
    "voltage": "48V",
    "capacity": "100Ah",
    "chemistry": "LFP",
    "price": 60000,
    "priceWithCharger": false,
    "description": "SR INDUSTRIES 48V 100Ah LiFePO₄ (LFP) lithium battery for e-rickshaws. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "E-Rickshaws",
      "Electric 3-Wheelers"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "48V",
      "Rated Capacity": "100Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "4.80 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/sr/sr-industries-e-rickshaw-lithium-battery-48v-100ah.webp",
    "thumb": "assets/images/sr/sr-industries-e-rickshaw-lithium-battery-48v-100ah-thumb.webp",
    "imageAlt": "SR INDUSTRIES E-Rickshaw Lithium Battery 48V 100Ah LiFePO4 (LFP)",
    "imageWidth": 629,
    "imageHeight": 900,
    "gallery": [
      "assets/images/sr/sr-industries-e-rickshaw-lithium-battery-48v-100ah.webp"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "erb-51v-100ah",
    "name": "E-Rickshaw Battery 51.2V 100Ah",
    "category": "E-Rickshaw Batteries",
    "voltage": "51.2V",
    "capacity": "100Ah",
    "chemistry": "LFP",
    "price": 75000,
    "priceWithCharger": false,
    "description": "SR INDUSTRIES 51.2V 100Ah LiFePO₄ (LFP) lithium battery for e-rickshaws. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "E-Rickshaws",
      "Electric 3-Wheelers"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "51.2V",
      "Rated Capacity": "100Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "5.12 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/sr/sr-industries-e-rickshaw-lithium-battery-51-2v-100ah.webp",
    "thumb": "assets/images/sr/sr-industries-e-rickshaw-lithium-battery-51-2v-100ah-thumb.webp",
    "imageAlt": "SR INDUSTRIES E-Rickshaw Lithium Battery 51.2V 100Ah LiFePO4 (LFP)",
    "imageWidth": 1280,
    "imageHeight": 853,
    "gallery": [
      "assets/images/sr/sr-industries-e-rickshaw-lithium-battery-51-2v-100ah.webp"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "lsb-60v-30ah-a",
    "name": "EV Scooter Battery 60V 30Ah (Model A)",
    "category": "Lithium Scooter Batteries",
    "voltage": "60V",
    "capacity": "30Ah",
    "chemistry": "LFP",
    "price": 23000,
    "priceWithCharger": true,
    "description": "SR INDUSTRIES 60V 30Ah LiFePO₄ (LFP) lithium battery for electric scooters. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "Electric Scooters",
      "Two-Wheeler EVs"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "60V",
      "Rated Capacity": "30Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "1.80 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Included": "Battery + Charger",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/lsb-60v-30ah-a.jpeg",
    "gallery": [
      "assets/images/products/lsb-60v-30ah-a.jpeg"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "lsb-60v-30ah-b",
    "name": "EV Scooter Battery 60V 30Ah (Model B)",
    "category": "Lithium Scooter Batteries",
    "voltage": "60V",
    "capacity": "30Ah",
    "chemistry": "LFP",
    "price": 27000,
    "priceWithCharger": true,
    "description": "SR INDUSTRIES 60V 30Ah LiFePO₄ (LFP) lithium battery for electric scooters. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "Electric Scooters",
      "Two-Wheeler EVs"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "60V",
      "Rated Capacity": "30Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "1.80 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Included": "Battery + Charger",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/lsb-60v-30ah-b.jpeg",
    "gallery": [
      "assets/images/products/lsb-60v-30ah-b.jpeg"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "erb-48v-200ah",
    "name": "E-Rickshaw Battery Pack 48V 200Ah",
    "category": "E-Rickshaw Batteries",
    "voltage": "48V",
    "capacity": "200Ah",
    "chemistry": "LFP",
    "price": 120000,
    "priceWithCharger": false,
    "description": "SR INDUSTRIES 48V 200Ah LiFePO₄ (LFP) lithium battery for e-rickshaws. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "E-Rickshaws",
      "Electric 3-Wheelers"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "48V",
      "Rated Capacity": "200Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "9.6 kWh (48V nominal) / 10.24 kWh (51.2V nominal)",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/erb-48v-200ah.jpeg",
    "gallery": [
      "assets/images/products/erb-48v-200ah.jpeg"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "lsb-60v-45ah",
    "name": "EV Scooter Battery 60V 45Ah",
    "category": "Lithium Scooter Batteries",
    "voltage": "60V",
    "capacity": "45Ah",
    "chemistry": "LFP",
    "price": 32000,
    "priceWithCharger": true,
    "description": "SR INDUSTRIES 60V 45Ah LiFePO₄ (LFP) lithium battery for electric scooters. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "Electric Scooters",
      "Two-Wheeler EVs"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "60V",
      "Rated Capacity": "45Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "2.70 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Included": "Battery + Charger",
      "Warranty": "2 Years"
    },
    "image": "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-45ah.webp",
    "thumb": "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-45ah-thumb.webp",
    "imageAlt": "SR INDUSTRIES EV Scooter Lithium Battery 60V 45Ah LiFePO4 (LFP)",
    "imageWidth": 629,
    "imageHeight": 900,
    "gallery": [
      "assets/images/sr/sr-industries-ev-scooter-lithium-battery-60v-45ah.webp"
    ],
    "warranty": "2 Years Warranty"
  },
  {
    "id": "lsb-72v-30ah",
    "name": "EV Scooter Battery 72V 30Ah",
    "category": "Lithium Scooter Batteries",
    "voltage": "72V",
    "capacity": "30Ah",
    "chemistry": "LFP",
    "price": 30500,
    "priceWithCharger": true,
    "description": "SR INDUSTRIES 72V 30Ah LiFePO₄ (LFP) lithium battery for electric scooters. Long cycle life, built-in BMS protection and a 2 Year Warranty.",
    "applications": [
      "Electric Scooters",
      "Two-Wheeler EVs"
    ],
    "features": [
      "LFP (LiFePO₄) chemistry — safe, long cycle life",
      "Integrated BMS protection (OV / UV / OC / OT)",
      "Rugged, durable enclosure",
      "2 Year Warranty with support"
    ],
    "specs": {
      "Nominal Voltage": "72V",
      "Rated Capacity": "30Ah",
      "Cell Chemistry": "LFP (LiFePO₄)",
      "Energy": "2.16 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Included": "Battery + Charger",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/lsb-72v-30ah.jpeg",
    "gallery": [
      "assets/images/products/lsb-72v-30ah.jpeg"
    ],
    "warranty": "2 Years Warranty"
  },
  /* ---- Added from the original product photographs supplied by SR INDUSTRIES.
          Specifications below are exactly what is printed on each product label.
          No price is shown (Price on enquiry). Please verify before publishing. ---- */
  {
    id: "evps-72v-100ah",
    name: "EV Power System Lithium Battery Pack 72V 100Ah",
    category: "EV Power Systems",
    voltage: "72V",
    capacity: "100Ah",
    chemistry: "LFP",
    price: 0,
    description: "SR INDUSTRIES 72V 100Ah LiFePO₄ (LFP) EV power system battery pack with BMS protection, for light electric vehicles and utility platforms. Share your requirement for a quotation.",
    applications: ["Light Electric Vehicles", "Utility EV Platforms"],
    features: ["LFP (LiFePO₄) chemistry", "BMS protection (OV / UV / OC / OT)", "7.20 kWh energy"],
    specs: { "Nominal Voltage": "72V", "Rated Capacity": "100Ah", "Cell Chemistry": "LFP (LiFePO₄)", "Energy": "7.20 kWh", "Protection": "BMS: OV / UV / OC / OT" },
    image: "assets/images/sr/sr-industries-ev-power-system-72v-100ah.webp",
    thumb: "assets/images/sr/sr-industries-ev-power-system-72v-100ah-thumb.webp",
    imageAlt: "SR INDUSTRIES EV Power Systems lithium battery pack 72V 100Ah LiFePO4 (LFP)",
    imageWidth: 629, imageHeight: 900,
    gallery: ["assets/images/sr/sr-industries-ev-power-system-72v-100ah.webp"],
    warranty: "2 Years Warranty",
  },
  {
    id: "lfp-cell-3v2-100ah",
    name: "LFP Prismatic Battery Cell 3.2V 100Ah",
    category: "LFP Battery Cells",
    voltage: "3.2V",
    capacity: "100Ah",
    chemistry: "LFP",
    price: 0,
    description: "SR INDUSTRIES prismatic LiFePO₄ (LFP) battery cell, 3.2V 100Ah, for building EV and energy storage battery packs. Long cycle life.",
    applications: ["Battery Pack Assembly", "EV Battery Packs", "Energy Storage"],
    features: ["Prismatic LiFePO₄ cell", "Grade A cells", "Long cycle life"],
    specs: { "Nominal Voltage": "3.2V", "Rated Capacity": "100Ah", "Cell Chemistry": "LFP (LiFePO₄)", "Energy": "320 Wh", "Cell Format": "Prismatic" },
    image: "assets/images/sr/sr-industries-lfp-prismatic-battery-cells-3-2v-100ah.webp",
    thumb: "assets/images/sr/sr-industries-lfp-prismatic-battery-cells-3-2v-100ah-thumb.webp",
    imageAlt: "SR INDUSTRIES LFP prismatic LiFePO4 battery cells 3.2V 100Ah",
    imageWidth: 629, imageHeight: 900,
    gallery: ["assets/images/sr/sr-industries-lfp-prismatic-battery-cells-3-2v-100ah.webp"],
    warranty: "2 Years Warranty",
  },
  {
    id: "nmc-cell-3v7-100ah",
    name: "NMC Prismatic Battery Cell 3.7V 100Ah",
    category: "NMC Battery Cells",
    voltage: "3.7V",
    capacity: "100Ah",
    chemistry: "NMC",
    price: 0,
    description: "SR INDUSTRIES prismatic NMC lithium-ion battery cell, 3.7V 100Ah, for compact, high energy-density battery packs.",
    applications: ["Battery Pack Assembly", "Compact EV Packs"],
    features: ["Prismatic NMC lithium-ion cell", "Grade A cells", "High energy density"],
    specs: { "Nominal Voltage": "3.7V", "Rated Capacity": "100Ah", "Cell Chemistry": "NMC (Lithium-ion)", "Energy": "370 Wh", "Cell Format": "Prismatic" },
    image: "assets/images/sr/sr-industries-nmc-prismatic-battery-cells-3-7v-100ah.webp",
    thumb: "assets/images/sr/sr-industries-nmc-prismatic-battery-cells-3-7v-100ah-thumb.webp",
    imageAlt: "SR INDUSTRIES NMC prismatic lithium-ion battery cells 3.7V 100Ah",
    imageWidth: 675, imageHeight: 900,
    gallery: ["assets/images/sr/sr-industries-nmc-prismatic-battery-cells-3-7v-100ah.webp"],
    warranty: "2 Years Warranty",
  },
  {
    id: "chg-60v-72v-10a",
    name: "Smart Lithium Battery Charger 60V 10A / 72V 10A",
    category: "Battery Chargers",
    voltage: "60V / 72V",
    capacity: "10A",
    chemistry: "LFP / NMC compatible",
    price: 0,
    description: "SR INDUSTRIES smart fast charger for 60V and 72V lithium battery packs used in EV scooters and e-rickshaws. LiFePO₄ and NMC compatible.",
    applications: ["EV Scooters", "E-Rickshaws"],
    features: ["60V 10A / 72V 10A output", "Efficiency above 92%", "Multi-protection (OCP / OVP / SCP / OTP)"],
    specs: { "Output Voltage": "60V - 72V", "Charging Current": "10A", "Efficiency": ">92%", "Protection": "OCP / OVP / SCP / OTP", "Compatibility": "LiFePO₄ & NMC" },
    image: "assets/images/sr/sr-industries-smart-lithium-battery-charger-60v-72v-10a.webp",
    thumb: "assets/images/sr/sr-industries-smart-lithium-battery-charger-60v-72v-10a-thumb.webp",
    imageAlt: "SR INDUSTRIES smart lithium battery charger 60V 10A and 72V 10A for EV scooters and e-rickshaws",
    imageWidth: 629, imageHeight: 900,
    gallery: ["assets/images/sr/sr-industries-smart-lithium-battery-charger-60v-72v-10a.webp"],
    warranty: "2 Years Warranty",
  },
  {
    id: "cbp-custom",
    name: "Custom Lithium Battery Pack",
    category: "Custom Battery Packs",
    voltage: "Custom",
    capacity: "Custom",
    chemistry: "LFP / NMC",
    price: 0,
    description: "Tailor-made lithium battery packs built to your voltage, capacity and enclosure needs. Share your requirement for a quotation.",
    applications: ["Industrial Equipment", "Solar & Energy Storage", "Custom EVs"],
    features: ["Custom voltage & capacity", "BMS tuned to your application", "2 Year Warranty"],
    specs: { "Voltage / Capacity": "As per requirement", "Cell Chemistry": "LFP or NMC", "Warranty": "2 Years" },
    image: "assets/images/sr/sr-industries-custom-lithium-battery-pack.webp",
    thumb: "assets/images/sr/sr-industries-custom-lithium-battery-pack-thumb.webp",
    imageAlt: "SR INDUSTRIES custom lithium battery pack, 24V-96V, LiFePO4 / NMC options",
    imageWidth: 629, imageHeight: 900,
    gallery: ["assets/images/sr/sr-industries-custom-lithium-battery-pack.webp"],
    warranty: "2 Years Warranty",
  },
];
