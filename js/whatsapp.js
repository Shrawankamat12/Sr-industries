/* ============================================================
   SR INDUSTRIES — WHATSAPP MESSAGE BUILDER
============================================================ */
(function () {
  "use strict";

  window.getWhatsAppNumber = function () {
    const raw = (window.COMPANY_CONFIG && window.COMPANY_CONFIG.whatsapp) || "";
    const digits = raw.replace(/[^\d]/g, "");
    return digits || raw;
  };

  window.isWhatsAppConfigured = function () {
    const raw = (window.COMPANY_CONFIG && window.COMPANY_CONFIG.whatsapp) || "";
    return Boolean(raw && !raw.startsWith("ADD_") && /\d{8,}/.test(raw.replace(/[^\d]/g, "")));
  };

  window.buildWhatsAppMessage = function (data) {
    const cfg = window.COMPANY_CONFIG || { name: "SR INDUSTRIES" };
    const lines = [];
    lines.push(`Hello ${cfg.name},`);
    lines.push("");

    if (data.enquiryType === "Dealer") {
      lines.push("I would like to apply for a Dealer / Distributor partnership.");
    } else if (data.enquiryType === "Custom") {
      lines.push("I would like to enquire about a Custom Lithium Battery Solution.");
    } else if (data.enquiryType === "Bulk") {
      lines.push("I would like to submit a Bulk Order Enquiry.");
    } else if (data.enquiryType === "Application") {
      lines.push("I would like to enquire about battery solutions for our application.");
    } else {
      lines.push("I would like to enquire about your battery products.");
    }

    lines.push("");
    if (data.enquiryType) lines.push(`Enquiry Type: ${data.enquiryType}`);
    if (data.name) lines.push(`Customer Name: ${data.name}`);
    if (data.company) lines.push(`Company: ${data.company}`);
    if (data.phone) lines.push(`Phone: ${data.phone}`);
    if (data.email) lines.push(`Email: ${data.email}`);
    if (data.product) lines.push(`Product: ${data.product}`);
    if (data.category) lines.push(`Category: ${data.category}`);
    if (data.voltage) lines.push(`Required Voltage: ${data.voltage}`);
    if (data.capacity) lines.push(`Required Capacity: ${data.capacity}`);
    if (data.chemistry) lines.push(`Battery Chemistry: ${data.chemistry}`);
    if (data.quantity) lines.push(`Quantity: ${data.quantity}`);
    if (data.application) lines.push(`Application: ${data.application}`);
    if (data.city) lines.push(`City: ${data.city}`);
    if (data.state) lines.push(`State: ${data.state}`);
    if (data.businessType) lines.push(`Business Type: ${data.businessType}`);
    if (data.experience) lines.push(`Years of Experience: ${data.experience}`);
    if (data.subject) lines.push(`Subject: ${data.subject}`);
    if (data.message) lines.push(`Message: ${data.message}`);
    lines.push(`Submission Date: ${new Date().toLocaleString()}`);
    lines.push("");
    lines.push("Please contact me with further details.");
    return lines.join("\n");
  };

  window.getWhatsAppUrl = function (text) {
    const num = window.getWhatsAppNumber();
    const encoded = encodeURIComponent(text || "");
    if (!num || num.startsWith("ADD_")) {
      return `https://wa.me/?text=${encoded}`;
    }
    return `https://wa.me/${num}?text=${encoded}`;
  };
})();
