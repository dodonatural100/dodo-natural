import nodemailer from "nodemailer";

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD is not set in Vercel.");
  }
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
}

function escapeHtml(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function money(n) {
  return `EGP ${Number(n).toFixed(2)}`;
}

function baseTemplate(bodyHtml) {
  return `<!DOCTYPE html>
<html dir="ltr" lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background-color:#FBF7F0;font-family:Arial,sans-serif;color:#2B2118;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FBF7F0;">
    <tr><td align="center" style="padding:28px 14px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #EDE1D1;">
        <tr>
          <td style="background-color:#8B5E34;background-image:linear-gradient(120deg,#8B5E34,#C89A5D);padding:28px 24px;text-align:center;">
            <span style="font-size:24px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">Dodo Natural</span>
          </td>
        </tr>
        <tr><td style="padding:30px 26px;">${bodyHtml}</td></tr>
        <tr>
          <td style="padding:18px 26px;background-color:#FBF7F0;text-align:center;font-size:12px;color:#6B5D4F;border-top:1px solid #EDE1D1;">
            Dodo Natural — Natural Hair &amp; Skin Care
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function invoiceHtml(order) {
  const rows = order.items
    .map(
      (it) => `
      <tr>
        <td style="padding:10px 6px;border-bottom:1px solid #EDE1D1;text-align:left;">${escapeHtml(it.name)}</td>
        <td style="padding:10px 6px;border-bottom:1px solid #EDE1D1;text-align:center;">${it.qty}</td>
        <td style="padding:10px 6px;border-bottom:1px solid #EDE1D1;text-align:right;">${money(it.price * it.qty)}</td>
      </tr>`
    )
    .join("");

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-top:8px;">
      <thead>
        <tr>
          <th style="text-align:left;padding:8px 6px;border-bottom:2px solid #8B5E34;font-size:13px;color:#6B5D4F;">Product</th>
          <th style="text-align:center;padding:8px 6px;border-bottom:2px solid #8B5E34;font-size:13px;color:#6B5D4F;">Qty</th>
          <th style="text-align:right;padding:8px 6px;border-bottom:2px solid #8B5E34;font-size:13px;color:#6B5D4F;">Price</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;">
      <tr>
        <td style="padding:5px 6px;color:#6B5D4F;">Subtotal</td>
        <td style="padding:5px 6px;text-align:right;">${money(order.subtotal)}</td>
      </tr>
      <tr>
        <td style="padding:5px 6px;color:#6B5D4F;">Shipping</td>
        <td style="padding:5px 6px;text-align:right;">${money(order.shipping_fee)}</td>
      </tr>
      <tr>
        <td style="padding:10px 6px 0;font-weight:bold;font-size:17px;border-top:2px solid #2B2118;">Total</td>
        <td style="padding:10px 6px 0;font-weight:bold;font-size:17px;text-align:right;border-top:2px solid #2B2118;">${money(order.total)}</td>
      </tr>
    </table>`;
}

function plainInvoice(order) {
  const lines = order.items.map((it) => `- ${it.name} x ${it.qty}: ${money(it.price * it.qty)}`);
  lines.push(`Subtotal: ${money(order.subtotal)}`);
  lines.push(`Shipping: ${money(order.shipping_fee)}`);
  lines.push(`Total: ${money(order.total)}`);
  return lines.join("\n");
}

export async function sendAdminOrderEmail(order, toEmail) {
  const body = `
    <p style="font-size:19px;font-weight:bold;margin:0 0 4px;">New Order</p>
    <p style="color:#6B5D4F;margin:0 0 20px;">Order #${order.id} — ${new Date(order.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F3E6D3;border-radius:10px;margin-bottom:18px;">
      <tr><td style="padding:16px 18px;font-size:14px;line-height:1.9;">
        <strong>Name:</strong> ${escapeHtml(order.customer_name)}<br/>
        <strong>Phone:</strong> ${escapeHtml(order.phone)}<br/>
        ${order.email ? `<strong>Email:</strong> ${escapeHtml(order.email)}<br/>` : ""}
        <strong>Governorate:</strong> ${escapeHtml(order.governorate)}<br/>
        <strong>Address:</strong> ${escapeHtml(order.address)}<br/>
        ${order.notes ? `<strong>Notes:</strong> ${escapeHtml(order.notes)}` : ""}
      </td></tr>
    </table>

    ${invoiceHtml(order)}
  `;

  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Dodo Natural — Orders" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: `New Order #${order.id} from ${order.customer_name}`,
    html: baseTemplate(body),
    text: `New Order #${order.id}\nName: ${order.customer_name}\nPhone: ${order.phone}\nGovernorate: ${order.governorate}\nAddress: ${order.address}\n\n${plainInvoice(order)}`,
  });
}

export async function sendCustomerOrderEmail(order) {
  if (!order.email) return;

  const body = `
    <p style="font-size:19px;font-weight:bold;margin:0 0 10px;">Thank you for shopping with Dodo Natural</p>
    <p style="color:#6B5D4F;line-height:1.8;margin:0 0 20px;">
      We've received your order <strong>#${order.id}</strong> and we're preparing it with care. We'll contact you at
      <strong dir="ltr">${escapeHtml(order.phone)}</strong> soon to confirm delivery.
    </p>
    <p style="font-weight:bold;margin:0 0 4px;">Your Invoice</p>
    ${invoiceHtml(order)}
    <p style="margin-top:24px;color:#6B5D4F;font-size:13px;">
      If you have any questions, feel free to reach out to us on WhatsApp anytime.
    </p>
  `;

  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Dodo Natural" <${process.env.GMAIL_USER}>`,
    to: order.email,
    subject: "Your Dodo Natural Order Has Been Received",
    html: baseTemplate(body),
    text: `Thank you for shopping with Dodo Natural\nYour order #${order.id} has been received and is being prepared.\n\n${plainInvoice(order)}`,
  });
}
