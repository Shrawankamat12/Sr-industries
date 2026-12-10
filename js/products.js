/* ============================================================
   SR INDUSTRIES — PRODUCT CATALOGUE DATA
   Prices are ex-GST (GST 18% extra). "charger" = price includes charger.
   All products carry a 2 Year Warranty.
============================================================ */
window.PRODUCT_CATEGORIES = [
  "Lithium Scooter Batteries",
  "E-Rickshaw Batteries",
  "Custom Battery Packs",
];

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
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/lsb-60v-32ah.jpeg",
    "gallery": [
      "assets/images/products/lsb-60v-32ah.jpeg"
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
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/lsb-60v-40ah.jpeg",
    "gallery": [
      "assets/images/products/lsb-60v-40ah.jpeg"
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
      "Energy": "5.12 kWh",
      "Protection": "BMS: Overcharge, Over-discharge, Over-current & Over-temperature",
      "Warranty": "2 Years"
    },
    "image": "assets/images/products/erb-48v-100ah.png",
    "gallery": [
      "assets/images/products/erb-48v-100ah.png"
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
    "image": "assets/images/products/erb-51v-100ah.jpeg",
    "gallery": [
      "assets/images/products/erb-51v-100ah.jpeg"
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
    "image": "assets/images/products/lsb-60v-45ah.jpeg",
    "gallery": [
      "assets/images/products/lsb-60v-45ah.jpeg"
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
    image: "assets/images/products/custom-pack.jpg",
    gallery: ["assets/images/products/custom-pack.jpg", "assets/images/products/custom-pack-detail.jpg"],
    warranty: "2 Years Warranty",
  },
];
