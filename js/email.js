/* ============================================================
   SR INDUSTRIES — EMAILJS INTEGRATION
   Uses the official EmailJS Browser SDK v4
============================================================ */
(function () {
  "use strict";

  window.isEmailJSConfigured = function () {
    const cfg = (window.COMPANY_CONFIG && window.COMPANY_CONFIG.emailjs) || {};
    return Boolean(
      cfg.publicKey &&
        !cfg.publicKey.startsWith("ADD_") &&
        cfg.serviceId &&
        !cfg.serviceId.startsWith("ADD_") &&
        cfg.templateId &&
        !cfg.templateId.startsWith("ADD_")
    );
  };

  window.initEmailJS = function () {
    if (typeof emailjs === "undefined") return false;
    if (!window.isEmailJSConfigured()) return false;
    try {
      emailjs.init({ publicKey: COMPANY_CONFIG.emailjs.publicKey });
      return true;
    } catch (_) {
      return false;
    }
  };

  window.getEmailSubject = function (type) {
    const map = {
      General: "New General Enquiry – SR INDUSTRIES",
      Product: "New Product Enquiry – SR INDUSTRIES",
      Custom: "New Custom Battery Enquiry – SR INDUSTRIES",
      Bulk: "New Bulk Order Enquiry – SR INDUSTRIES",
      Dealer: "New Dealer Registration Enquiry – SR INDUSTRIES",
      Application: "New Application Enquiry – SR INDUSTRIES",
      Newsletter: "New Updates Request – SR INDUSTRIES",
    };
    return map[type] || "New Enquiry – SR INDUSTRIES";
  };

  /**
   * Builds a clean HTML summary block containing only fields present in the form.
   * Useful inside EmailJS HTML templates via {{{details_html}}} or {{formatted_details}}.
   */
  window.buildEmailDetailsText = function (payload) {
    const rows = [
      ["Company Name", payload.company_name],
      ["Enquiry Type", payload.enquiry_type],
      ["Customer Name", payload.customer_name],
      ["Customer Company", payload.customer_company],
      ["Customer Email", payload.customer_email],
      ["Customer Phone", payload.customer_phone],
      ["Product Name", payload.product],
      ["Category", payload.category],
      ["Required Voltage", payload.voltage],
      ["Required Capacity", payload.capacity],
      ["Battery Chemistry", payload.chemistry],
      ["Quantity", payload.quantity],
      ["Application", payload.application],
      ["City", payload.city],
      ["State", payload.state],
      ["Business Type", payload.business_type],
      ["Years of Experience", payload.experience],
      ["Message", payload.message],
      ["Submission Date", payload.submission_date],
    ];
    return rows
      .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== "")
      .map(([label, val]) => `${label}: ${val}`)
      .join("\n");
  };

  window.sendEnquiryEmail = async function (payload) {
    if (typeof emailjs === "undefined") {
      throw new Error("EmailJS SDK failed to load. Check internet connection.");
    }
    if (!window.isEmailJSConfigured()) {
      throw new Error(
        "EmailJS credentials are not configured in js/config.js. See EMAILJS_SETUP.md."
      );
    }

    const cfg = COMPANY_CONFIG.emailjs;
    const enrichedPayload = Object.assign({}, payload, {
      to_email: COMPANY_CONFIG.email,
      formatted_details: window.buildEmailDetailsText(payload),
    });

    return emailjs.send(cfg.serviceId, cfg.templateId, enrichedPayload, {
      publicKey: cfg.publicKey,
    });
  };
})();
