import nodemailer from "nodemailer";

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    throw new Error("GMAIL_USER أو GMAIL_APP_PASSWORD مش متضافين في إعدادات Vercel.");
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
  return `${Number(n).toFixed(2)} ج.م`;
}

function baseTemplate(bodyHtml) {
  return `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background-color:#FBF6F0;font-family:Tahoma,Arial,sans-serif;color:#2A1E22;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FBF6F0;">
    <tr><td align="center" style="padding:28px 14px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #F1E2E7;">
        <tr>
          <td style="background-color:#C81E70;background-image:linear-gradient(120deg,#C81E70,#E97A1F);padding:28px 24px;text-align:center;">
            <span style="font-size:24px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">Dodo Natural</span>
          </td>
        </tr>
        <tr><td style="padding:30px 26px;">${bodyHtml}</td></tr>
        <tr>
          <td style="padding:18px 26px;background-color:#FBF6F0;text-align:center;font-size:12px;color:#6B5B5F;border-top:1px solid #F1E2E7;">
            Dodo Natural — منتجات طبيعية للعناية بالشعر والبشرة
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
        <td style="padding:10px 6px;border-bottom:1px solid #F1E2E7;text-align:right;">${escapeHtml(it.name)}</td>
        <td style="padding:10px 6px;border-bottom:1px solid #F1E2E7;text-align:center;">${it.qty}</td>
        <td style="padding:10px 6px;border-bottom:1px solid #F1E2E7;text-align:left;">${money(it.price * it.qty)}</td>
      </tr>`
    )
    .join("");

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-top:8px;">
      <thead>
        <tr>
          <th style="text-align:right;padding:8px 6px;border-bottom:2px solid #C81E70;font-size:13px;color:#6B5B5F;">المنتج</th>
          <th style="text-align:center;padding:8px 6px;border-bottom:2px solid #C81E70;font-size:13px;color:#6B5B5F;">الكمية</th>
          <th style="text-align:left;padding:8px 6px;border-bottom:2px solid #C81E70;font-size:13px;color:#6B5B5F;">السعر</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;">
      <tr>
        <td style="padding:5px 6px;color:#6B5B5F;">الإجمالي الفرعي</td>
        <td style="padding:5px 6px;text-align:left;">${money(order.subtotal)}</td>
      </tr>
      <tr>
        <td style="padding:5px 6px;color:#6B5B5F;">الشحن</td>
        <td style="padding:5px 6px;text-align:left;">${money(order.shipping_fee)}</td>
      </tr>
      <tr>
        <td style="padding:10px 6px 0;font-weight:bold;font-size:17px;border-top:2px solid #2A1E22;">الإجمالي الكلي</td>
        <td style="padding:10px 6px 0;font-weight:bold;font-size:17px;text-align:left;border-top:2px solid #2A1E22;">${money(order.total)}</td>
      </tr>
    </table>`;
}

export async function sendAdminOrderEmail(order, toEmail) {
  const body = `
    <p style="font-size:19px;font-weight:bold;margin:0 0 4px;">طلب جديد 🎉</p>
    <p style="color:#6B5B5F;margin:0 0 20px;">رقم الطلب #${order.id} — ${new Date(order.created_at).toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" })}</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FDEAE2;border-radius:10px;margin-bottom:18px;">
      <tr><td style="padding:16px 18px;font-size:14px;line-height:1.9;">
        <strong>الاسم:</strong> ${escapeHtml(order.customer_name)}<br/>
        <strong>الهاتف:</strong> ${escapeHtml(order.phone)}<br/>
        ${order.email ? `<strong>الإيميل:</strong> ${escapeHtml(order.email)}<br/>` : ""}
        <strong>المحافظة:</strong> ${escapeHtml(order.governorate)}<br/>
        <strong>العنوان:</strong> ${escapeHtml(order.address)}<br/>
        ${order.notes ? `<strong>ملاحظات:</strong> ${escapeHtml(order.notes)}` : ""}
      </td></tr>
    </table>

    ${invoiceHtml(order)}
  `;

  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Dodo Natural — طلبات" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: `طلب جديد #${order.id} من ${order.customer_name}`,
    html: baseTemplate(body),
  });
}

export async function sendCustomerOrderEmail(order) {
  if (!order.email) return;

  const body = `
    <p style="font-size:19px;font-weight:bold;margin:0 0 10px;">شكرًا لتسوقك من دودو ناتشورال 🌿</p>
    <p style="color:#6B5B5F;line-height:1.8;margin:0 0 20px;">
      استلمنا طلبك رقم <strong>#${order.id}</strong> وهنجهزه بعناية. هنتواصل معاكي على رقم
      <strong dir="ltr">${escapeHtml(order.phone)}</strong> لتأكيد التوصيل قريبًا.
    </p>
    <p style="font-weight:bold;margin:0 0 4px;">فاتورة طلبك</p>
    ${invoiceHtml(order)}
    <p style="margin-top:24px;color:#6B5B5F;font-size:13px;">
      لو عندك أي استفسار، تقدري تتواصلي معانا في أي وقت على واتساب.
    </p>
  `;

  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Dodo Natural" <${process.env.GMAIL_USER}>`,
    to: order.email,
    subject: "تم استلام طلبك من Dodo Natural 🌿",
    html: baseTemplate(body),
  });
}
