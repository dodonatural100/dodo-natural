# Dodo Natural — Phase 5 Pre-launch Test Checklist

This checklist is for a Vercel Preview deployment using a separate test database and test email settings. Do not use production customer data or place test orders against the live database.

## Environment and deployment
- [ ] Create a Preview deployment from a separate branch; do not deploy this ZIP directly to Production.
- [ ] Configure Preview-only `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `ADMIN_PASSWORD`, `SESSION_SECRET`, and SMTP variables.
- [ ] Generate a unique random `SESSION_SECRET` (at least 32 bytes); never reuse the README example or commit secrets.
- [ ] Confirm the Preview database is disposable and isolated from production.
- [ ] Run `npm ci`, `npm run lint`, and `npm run build` in the project root; resolve all errors before testing.

## Storefront
- [ ] Open the homepage in desktop and mobile widths; confirm bilingual content and Quiet Luxury styling.
- [ ] Confirm only the intended five newest in-stock products appear.
- [ ] Open each product page; verify name, description, image, price, availability, and add-to-cart behavior.
- [ ] Confirm out-of-stock products cannot be purchased.
- [ ] Check empty-cart, populated-cart, quantity changes, item removal, and refresh behavior.

## Checkout and order lifecycle
- [ ] Submit invalid/missing name, phone, governorate, address, and malformed email; confirm helpful validation.
- [ ] Tamper with client-side product prices and names; confirm server-side order totals use database values.
- [ ] Test zero, negative, fractional, excessive, duplicate, and unavailable product quantities/IDs.
- [ ] Confirm an order containing any unavailable item is rejected as a whole; no partial order should be created.
- [ ] Place one clearly marked test order in Preview; verify exactly one database record and correct item subtotal, shipping, and total.
- [ ] Confirm the confirmation page token resolves only that test order.
- [ ] Confirm admin notification and customer email behavior; verify failure states do not erase the saved order.
- [ ] Test each admin order status transition and customer-email resend.

## Admin and uploads
- [ ] Confirm unauthenticated users are redirected from every admin page.
- [ ] Confirm login, logout, session expiry, and wrong-password behavior.
- [ ] Confirm product create/edit/delete and settings changes require an admin session.
- [ ] Confirm image uploads reject unauthenticated requests and disallowed/oversized files.

## SEO and security
- [ ] Check `/robots.txt` and `/sitemap.xml` on Preview; verify only public pages/products are listed.
- [ ] Confirm admin, cart, checkout, and order confirmation pages are not indexable.
- [ ] Inspect response headers for the configured security headers.
- [ ] Verify no `.env*`, credentials, database URLs, or private tokens are committed to Git.

## Production release gate
- [ ] Review all five product records, photos, prices, stock flags, shipping fee, WhatsApp number, and notification email.
- [ ] Back up the production database before release.
- [ ] Promote only after Preview tests pass; then perform one controlled live smoke test and verify the resulting order/email.
