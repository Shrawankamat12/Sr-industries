# EmailJS Setup Guide — SR INDUSTRIES

Follow these 10 steps to enable automatic corporate email delivery for every enquiry form on the SR INDUSTRIES website.

> **Security Note:** Never store or expose private API keys in frontend JavaScript. Use **only** your EmailJS **Public Key**, **Service ID**, and **Template ID**, and restrict allowed domains in your EmailJS dashboard.

---

## 1. Create an EmailJS Account
1. Visit [https://www.emailjs.com/](https://www.emailjs.com/) and create an account.
2. Sign in to the EmailJS Dashboard.

## 2. Connect the Official Company Email Service
1. Go to **Email Services → Add New Service**.
2. Select your email provider (Gmail, Microsoft 365 / Outlook, Zoho, or Custom SMTP).
3. Authorize the official **SR INDUSTRIES** email inbox that should receive customer enquiries.
4. Copy the generated **Service ID**.

## 3. Create an HTML Email Template
1. Go to **Email Templates → Create New Template**.
2. Set **To Email** to `{{to_email}}` (or your official SR INDUSTRIES email address).
3. Set **Subject** to:
   ```text
   {{subject}}
   ```
4. Set **Reply To** to `{{customer_email}}`.
5. Switch to the **Source Code (`<>`)** editor and paste this clean HTML email template:

```html
<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;border:1px solid #d9e6f2;border-radius:12px;overflow:hidden;">
  <div style="background:linear-gradient(135deg,#073B78,#0877D9,#13B7B0);padding:24px;color:#ffffff;">
    <h2 style="margin:0;font-size:20px;">{{company_name}} — {{enquiry_type}} Enquiry</h2>
    <p style="margin:6px 0 0;font-size:13px;opacity:0.9;">Submitted on {{submission_date}}</p>
  </div>
  <div style="padding:24px;background:#ffffff;color:#122033;">
    <p style="margin:0 0 14px;font-size:14px;">A new customer enquiry was submitted through the website:</p>
    <pre style="background:#f2f8fc;padding:16px;border-radius:8px;border:1px solid #d9e6f2;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;white-space:pre-wrap;margin:0;">{{formatted_details}}</pre>
  </div>
  <div style="background:#062653;color:#cbd5e1;padding:14px 24px;font-size:12px;">
    SR INDUSTRIES · Lithium Battery Solutions &amp; EV Power Systems
  </div>
</div>
```

## 4. Configure Template Variables
The website sends the following variables automatically via `js/forms.js` and `js/email.js`:
- `{{company_name}}`
- `{{enquiry_type}}`
- `{{subject}}`
- `{{to_email}}`
- `{{customer_name}}`
- `{{customer_company}}`
- `{{customer_email}}`
- `{{customer_phone}}`
- `{{product}}`
- `{{category}}`
- `{{voltage}}`
- `{{capacity}}`
- `{{chemistry}}`
- `{{quantity}}`
- `{{application}}`
- `{{city}}`
- `{{state}}`
- `{{business_type}}`
- `{{experience}}`
- `{{message}}`
- `{{submission_date}}`
- `{{formatted_details}}` (automatically omits empty fields that do not apply to the form)

## 5. Copy the Public Key
1. Go to **Account → General → API Keys**.
2. Copy your **Public Key**.

## 6. Copy the Service ID
Copy the **Service ID** from **Email Services**.

## 7. Copy the Template ID
Copy the **Template ID** from **Email Templates → Settings**.

## 8. Add Credentials to `js/config.js`
Open `js/config.js` and replace the placeholders inside `COMPANY_CONFIG`:

```js
email: "your-official-email@yourdomain.com",
phone: "+91XXXXXXXXXX",
whatsapp: "91XXXXXXXXXX",

emailjs: {
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID",
}
```

## 9. Configure Allowed Website Domains
1. In EmailJS, go to **Account → Security**.
2. Add your production domain (e.g., `https://srindustries.com` and `https://www.srindustries.com`) to the **Allowed Origins / Domains** list.
3. Keep `http://localhost` / `http://127.0.0.1` only during local testing if needed, then remove before final production lock-down.

## 10. Test Email Delivery
1. Open the website using **VS Code Live Server** or your deployed HTTPS URL.
2. Submit a test enquiry on `contact.html`, `custom-solutions.html`, `dealer-registration.html`, or `product-details.html`.
3. Confirm:
   - The official company inbox receives the formatted EmailJS email with the matching subject line.
   - WhatsApp opens with the exact same pre-filled enquiry details.
   - Both channels match and no error banner appears.

```

## 9. Configure Allowed Website Domains
1. In EmailJS, go to **Account → Security**.
2. Add your production domain (e.g., `https://srindustries.com` and `https://www.srindustries.com`) to the **Allowed Origins / Domains** list.
3. Keep `http://localhost` / `http://127.0.0.1` only during local testing if needed, then remove before final production lock-down.

## 10. Test Email Delivery
1. Open the website using **VS Code Live Server** or your deployed HTTPS URL.
2. Submit a test enquiry on `contact.html`, `custom-solutions.html`, `dealer-registration.html`, or `product-details.html`.
3. Confirm:
   - The official company inbox receives the formatted EmailJS email with the matching subject line.
   - WhatsApp opens with the exact same pre-filled enquiry details.
   - Both channels match and no error banner appears.