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
      General: "New General Business Enquiry – SR INDUSTRIES",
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

  window.friendlyEmailError = function (err) {
    const status = err && err.status;
    const text = (err && (err.text || err.message)) || "";
    if (status === 403 || /origin|domain|forbidden/i.test(text))
      return "This website address is not allowed to send email yet. Please use WhatsApp or email us directly.";
    if (status === 429) return "Too many requests. Please wait a minute and try again.";
    if (status === 400 || status === 412)
      return "The email service rejected the request. Please use WhatsApp or email us directly.";
    if (/network|failed to fetch|timeout/i.test(text) || status === 0)
      return "Network problem. Check your connection and try again.";
    return text || "Email could not be sent.";
  };

  window.sendEnquiryEmail = async function (payload) {
    if (typeof emailjs === "undefined") {
      throw new Error("Email service failed to load. Check your internet connection.");
    }
    if (!window.isEmailJSConfigured()) {
      throw new Error("Email sending is not set up yet. Please use WhatsApp or email srindustries072@gmail.com.");
    }
    const cfg = COMPANY_CONFIG.emailjs;
    const enrichedPayload = Object.assign({}, payload, {
      to_email: COMPANY_CONFIG.email, // informational; the recipient is fixed inside the EmailJS template
      reply_to: payload.customer_email || "",
      from_name: payload.customer_name || "Website visitor",
      formatted_details: window.buildEmailDetailsText(payload),
    });
    let timer;
    const timeout = new Promise((_, rej) => {
      timer = setTimeout(() => rej({ status: 0, text: "timeout" }), 20000);
    });
    try {
      const res = await Promise.race([
        emailjs.send(cfg.serviceId, cfg.templateId, enrichedPayload, { publicKey: cfg.publicKey }),
        timeout,
      ]);
      if (!res || res.status !== 200) throw { status: res && res.status, text: "Email service did not accept the request." };
      return res;
    } catch (err) {
      throw new Error(window.friendlyEmailError(err));
    } finally {
      clearTimeout(timer);
    }
  };
})();
