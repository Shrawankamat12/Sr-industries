/* ============================================================
   SR INDUSTRIES — CENTRAL CONFIGURATION
   Edit all values below. Never hardcode company details elsewhere.
============================================================ */
const COMPANY_CONFIG = {
  name: "SR INDUSTRIES",
  tagline: "Powering a Greener Tomorrow",
  subtitle: "Innovative Energy Solutions for a Sustainable Future",
  businessCategory: "Lithium Battery Solutions & EV Power Systems",

  // Replace placeholders with official company contact details before deployment
  email: "ADD_OFFICIAL_EMAIL@srindustries.com",
  phone: "ADD_OFFICIAL_PHONE",
  whatsapp: "ADD_COUNTRY_CODE_AND_NUMBER", // Digits only with country code, e.g. 9198XXXXXXXX

  address:
    "Karounha, P.O. Kumarkhat, Ladania, Jaynagar Road, Madhubani, Bihar – 847232, India",

  mapEmbedUrl:
    "https://www.google.com/maps?q=Karounha,Ladania,Madhubani,Bihar,847232,India&output=embed",

  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
  },

  emailjs: {
    publicKey: "ADD_EMAILJS_PUBLIC_KEY",
    serviceId: "ADD_EMAILJS_SERVICE_ID",
    templateId: "ADD_EMAILJS_TEMPLATE_ID",
  },
};

// Safe global access
window.COMPANY_CONFIG = COMPANY_CONFIG;
