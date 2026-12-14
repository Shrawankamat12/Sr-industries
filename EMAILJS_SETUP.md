# SR INDUSTRIES – EmailJS → Gmail enquiry setup

All website enquiries go to **srindustries072@gmail.com** (the only enquiry mailbox).
The code is ready; it will NOT send until you paste real EmailJS credentials in `js/config.js`.

## 1. Create the EmailJS account and Gmail service
1. Sign up at https://www.emailjs.com (log in with srindustries072@gmail.com).
2. Email Services → Add Service → Gmail → connect srindustries072@gmail.com. Copy the **Service ID**.

## 2. Create the template
Email Templates → Create → set:
- **To Email:** `srindustries072@gmail.com` (typed in, NOT a variable – so nobody can redirect mail)
- **Reply-To:** `{{reply_to}}`
- **Subject:** `{{subject}}`
- **From Name:** `{{from_name}}`
- **Content (HTML):** paste the block below. Copy the **Template ID**.

```html
<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;border:1px solid #e6e6e6">
  <div style="background:#111;padding:18px 24px;border-bottom:4px solid #f26a1b">
    <span style="color:#f26a1b;font-size:20px;font-weight:bold">SR</span>
    <span style="color:#fff;font-size:20px;font-weight:bold"> INDUSTRIES</span>
    <div style="color:#bbb;font-size:12px">Lithium Battery Solutions &amp; EV Power Systems</div>
  </div>
  <div style="padding:24px;color:#111">
    <h2 style="margin:0 0 4px;color:#f26a1b">{{enquiry_type}} enquiry</h2>
    <p style="margin:0 0 16px;color:#666;font-size:13px">Received {{submission_date}}</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      <tr><td><b>Name</b></td><td>{{customer_name}}</td></tr>
      <tr><td><b>Company</b></td><td>{{customer_company}}</td></tr>
      <tr><td><b>Email</b></td><td>{{customer_email}}</td></tr>
      <tr><td><b>Phone</b></td><td>{{customer_phone}}</td></tr>
      <tr><td><b>Product</b></td><td>{{product}}</td></tr>
      <tr><td><b>Voltage / Capacity</b></td><td>{{voltage}} / {{capacity}}</td></tr>
      <tr><td><b>Quantity</b></td><td>{{quantity}}</td></tr>
      <tr><td><b>City / State</b></td><td>{{city}}, {{state}}</td></tr>
    </table>
    <p><b>Message</b><br>{{message}}</p>
    <pre style="white-space:pre-wrap;font-size:12px;color:#555">{{formatted_details}}</pre>
  </div>
</div>
```
The variable names above match what the code sends; for reference see `js/email.js` (`buildEmailDetailsText`) and `js/forms.js` to see exactly which fields are sent, and use `{{formatted_details}}` as the safety net – it always contains every field.

## 3. Account → API keys
Copy your **Public Key** (safe for frontend use). Never copy a Private Key into the site.

## 4. Edit `js/config.js`
```js
emailjs: { serviceId: "service_xxx", templateId: "template_xxx", publicKey: "xxxx" }
```

## 5. Security settings (EmailJS dashboard)
- Account → Security → **Allowed origins**: `https://srindustriesbattery.com` and `https://www.srindustriesbattery.com` (add only the ones you use).
- Turn on the domain restriction and, if offered, reCAPTCHA.
- Free plans have a monthly quota; watch usage.

## 6. Test (required before you rely on it)
Submit each form on the live site: Contact, a Product enquiry, Custom battery, Dealer registration, and the general enquiry. Confirm each arrives in Gmail with Reply-To set to the customer. Check Spam the first time.

Built-in protections: field validation, honeypot, 3-second minimum fill time, 5 submits per 10 minutes per browser, duplicate-submit lock, success shown only after EmailJS returns 200, and form input is kept when sending fails. A browser-side limit cannot stop a determined attacker; the allowed-origins setting and EmailJS quota are the real backstop.
