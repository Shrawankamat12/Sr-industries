/* ============================================================
   SR INDUSTRIES — CENTRAL DUAL ENQUIRY SYSTEM
   EmailJS (automatic email) + WhatsApp (pre-filled message)
============================================================ */
(function () {
  "use strict";

  if (typeof window.initEmailJS === "function") {
    window.initEmailJS();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getOrCreateFieldError(field) {
    const group = field.closest(".form-group") || field.parentElement;
    if (!group) return null;
    let err = group.querySelector(".field-error");
    if (!err) {
      err = document.createElement("span");
      err.className = "field-error";
      group.appendChild(err);
    }
    return err;
  }

  function validateField(field) {
    const val = field.value.trim();
    const errEl = getOrCreateFieldError(field);
    let message = "";

    if (field.hasAttribute("required") && !val) {
      message = "This field is required.";
    } else if (
      field.type === "email" &&
      val &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)
    ) {
      message = "Please enter a valid email address.";
    } else if (field.type === "tel" && val) {
      const digits = val.replace(/[^\d]/g, "");
      if (digits.length < 7 || digits.length > 15 || !/^[\d\s+\-()]+$/.test(val)) {
        message = "Please enter a valid mobile number (7–15 digits).";
      }
    } else if (field.type === "number" && val) {
      const min = field.getAttribute("min");
      if (min !== null && Number(val) < Number(min)) {
        message = `Value must be at least ${min}.`;
      }
    }

    if (message) {
      field.classList.add("error");
      field.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = message;
      return false;
    }

    field.classList.remove("error");
    field.removeAttribute("aria-invalid");
    if (errEl) errEl.textContent = "";
    return true;
  }

  const PAGE_LOADED = Date.now();
  const RATE_KEY = "sr_enquiry_log";
  function rateLimited() {
    try {
      const now = Date.now();
      const log = JSON.parse(localStorage.getItem(RATE_KEY) || "[]").filter((t) => now - t < 600000);
      return log.length >= 5;
    } catch (_) { return false; }
  }
  function recordSubmit() {
    try {
      const now = Date.now();
      const log = JSON.parse(localStorage.getItem(RATE_KEY) || "[]").filter((t) => now - t < 600000);
      log.push(now);
      localStorage.setItem(RATE_KEY, JSON.stringify(log));
    } catch (_) {}
  }

  function bindForm(form) {
    if (form.dataset.bound === "true") return;
    form.dataset.bound = "true";

    let submitting = false;
    let lastSubmitFingerprint = "";
    let lastSubmitTime = 0;

    const statusEl = form.querySelector(".form-status");
    const submitBtn = form.querySelector('[type="submit"]');
    const waBtn = form.querySelector("[data-wa-submit]");
    const defaultSubmitText = submitBtn ? submitBtn.innerHTML : "Send Enquiry";

    // Live validation on blur/input
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      if (field.name === "website_url") return;
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.classList.contains("error")) validateField(field);
      });
    });

    function collect() {
      const data = {
        enquiryType: form.dataset.enquiry || "General",
      };
      new FormData(form).forEach((val, key) => {
        if (key === "website_url") return;
        const trimmed = typeof val === "string" ? val.trim() : val;
        if (trimmed) data[key] = trimmed;
      });
      return data;
    }

    function validateAll() {
      let ok = true;
      let firstInvalid = null;
      form.querySelectorAll("input, select, textarea").forEach((field) => {
        if (field.name === "website_url") return;
        if (!validateField(field)) {
          ok = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });
      if (firstInvalid) firstInvalid.focus();
      return ok;
    }

    function setStatus(html, type) {
      if (!statusEl) return;
      statusEl.innerHTML = html;
      statusEl.className = "form-status " + (type || "");
      statusEl.style.display = html ? "block" : "none";
    }

    function attachCopyHandler(container, textToCopy) {
      const copyBtn = container.querySelector("[data-copy-enquiry]");
      if (!copyBtn) return;
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(textToCopy);
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy Enquiry Message";
          }, 2200);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = textToCopy;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
          copyBtn.textContent = "Copied!";
        }
      });
    }

    async function handleSubmit(e) {
      e.preventDefault();
      if (submitting) return;

      // Honeypot bot trap
      const honeypot = form.querySelector('[name="website_url"]');
      if (honeypot && honeypot.value.trim()) {
        setStatus("Submission blocked.", "error");
        return;
      }

      // Bots submit instantly: require a few seconds on the page
      if (Date.now() - PAGE_LOADED < 3000) {
        setStatus("Please take a moment to review your details, then submit again.", "error");
        return;
      }
      if (rateLimited()) {
        setStatus("Too many enquiries from this browser. Please wait a few minutes or use WhatsApp.", "error");
        return;
      }

      if (!validateAll()) {
        setStatus("Please correct the highlighted fields before submitting.", "error");
        return;
      }

      const data = collect();
      const type = form.dataset.enquiry || "General";
      const isNewsletter = type === "Newsletter";

      // Duplicate submission protection (same payload within 15s)
      const fingerprint = JSON.stringify(data);
      const now = Date.now();
      if (fingerprint === lastSubmitFingerprint && now - lastSubmitTime < 15000) {
        setStatus(
          "This enquiry was just submitted. Please wait a few seconds before sending again.",
          "error"
        );
        return;
      }

      const waText = window.buildWhatsAppMessage(data);
      const waUrl = window.getWhatsAppUrl(waText);

      // Prepare WhatsApp tab synchronously from click event BEFORE awaiting EmailJS (avoids popup blockers)
      let waWindow = null;
      if (!isNewsletter) {
        try {
          waWindow = window.open("about:blank", "_blank");
          if (waWindow && waWindow.document) {
            waWindow.document.write(
              "<!doctype html><title>Opening WhatsApp — SR INDUSTRIES</title>" +
                "<body style='font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f2f8fc;color:#062653;margin:0;text-align:center;padding:24px'>" +
                "<div><h2 style='margin-bottom:8px'>SR INDUSTRIES</h2><p>Preparing your WhatsApp enquiry…</p></div></body>"
            );
          }
        } catch (_) {
          waWindow = null;
        }
      }

      const payload = {
        company_name: COMPANY_CONFIG.name,
        enquiry_type: type,
        subject: window.getEmailSubject(type),
        customer_name: data.name || "",
        customer_company: data.company || "",
        customer_email: data.email || "",
        customer_phone: data.phone || "",
        product: data.product || "",
        category: data.category || "",
        voltage: data.voltage || "",
        capacity: data.capacity || "",
        chemistry: data.chemistry || "",
        quantity: data.quantity || "",
        application: data.application || "",
        city: data.city || "",
        state: data.state || "",
        business_type: data.businessType || "",
        experience: data.experience || "",
        message: data.message || data.subject || (isNewsletter ? "Subscribed for updates" : ""),
        submission_date: new Date().toLocaleString(),
      };

      submitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="btn-spinner"></span> Submitting…';
      }
      setStatus("Sending your enquiry email…", "loading");

      let emailOK = false;
      let emailErr = "";
      try {
        await window.sendEnquiryEmail(payload);
        emailOK = true;
      } catch (err) {
        emailErr = err && err.message ? err.message : "Email delivery failed.";
      }

      if (emailOK) recordSubmit();

      if (isNewsletter) {
        if (emailOK) {
          lastSubmitFingerprint = fingerprint;
          lastSubmitTime = Date.now();
          setStatus(
            "Thank you! Your updates request has been sent to SR INDUSTRIES.",
            "success"
          );
          form.reset();
        } else {
          setStatus(
            `Email delivery failed (${escapeHtml(emailErr)}). You can still connect via <a class="wa-fallback-link" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener">WhatsApp</a>.`,
            "error"
          );
        }
        submitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = defaultSubmitText;
        }
        return;
      }

      // Navigate prepared WhatsApp tab
      let waOpened = false;
      if (waWindow && !waWindow.closed) {
        try {
          waWindow.location.href = waUrl;
          waOpened = true;
        } catch (_) {
          waOpened = false;
        }
      }

      const actionsHtml = `
        <div class="status-actions">
          <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="wa-fallback-link">Open WhatsApp Enquiry</a>
          <button type="button" class="copy-msg-btn" data-copy-enquiry>Copy Enquiry Message</button>
        </div>
      `;

      if (emailOK) {
        lastSubmitFingerprint = fingerprint;
        lastSubmitTime = Date.now();
        const waNote = waOpened
          ? "WhatsApp has been opened with your pre-filled enquiry — please press <strong>Send</strong> inside WhatsApp to send the WhatsApp message."
          : "Your browser blocked the automatic WhatsApp tab. Please click <strong>Open WhatsApp Enquiry</strong> below and press Send inside WhatsApp.";
        setStatus(
          `<strong>Enquiry sent.</strong> Your enquiry has been emailed to ${escapeHtml(COMPANY_CONFIG.name)}. ${waNote}${actionsHtml}`,
          "success"
        );
        form.reset();
      } else {
        // Keep form data intact when EmailJS fails
        const waNote = waOpened
          ? "WhatsApp has been opened with your pre-filled details — please press <strong>Send</strong> inside WhatsApp so our team receives your enquiry."
          : "Please use <strong>Open WhatsApp Enquiry</strong> or copy your enquiry message below.";
        setStatus(
          `<strong>Email delivery failed:</strong> ${escapeHtml(emailErr)} Your form details have been preserved. ${waNote}${actionsHtml}`,
          "error"
        );
      }

      if (statusEl) attachCopyHandler(statusEl, waText);

      submitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultSubmitText;
      }
    }

    form.addEventListener("submit", handleSubmit);

    if (waBtn) {
      waBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (!validateAll()) {
          setStatus("Please correct the highlighted fields before opening WhatsApp.", "error");
          return;
        }
        const data = collect();
        const waText = window.buildWhatsAppMessage(data);
        const waUrl = window.getWhatsAppUrl(waText);
        let opened = null;
        try {
          opened = window.open(waUrl, "_blank"); if (opened) opened.opener = null;
        } catch (_) {
          opened = null;
        }
        const actionsHtml = `
          <div class="status-actions">
            <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="wa-fallback-link">Open WhatsApp Enquiry</a>
            <button type="button" class="copy-msg-btn" data-copy-enquiry>Copy Enquiry Message</button>
          </div>
        `;
        if (opened) {
          setStatus(
            `WhatsApp opened with your pre-filled enquiry. Please press <strong>Send</strong> inside WhatsApp to deliver your message.${actionsHtml}`,
            "success"
          );
        } else {
          setStatus(
            `Unable to open WhatsApp automatically. Click below to open WhatsApp or copy your message:${actionsHtml}`,
            "error"
          );
        }
        if (statusEl) attachCopyHandler(statusEl, waText);
      });
    }
  }

  window.initEnquiryForms = function () {
    document.querySelectorAll("form[data-enquiry]").forEach(bindForm);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.initEnquiryForms);
  } else {
    window.initEnquiryForms();
  }
})();
