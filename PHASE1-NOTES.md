# Dodo Natural — Phase 1 refresh

## Approved direction
- Bilingual English + Egyptian Arabic copy
- Quiet Luxury visual direction
- Homepage led by the current product collection

## Changes in this phase
- Replaced the previous homepage structure with a quieter editorial hero, collection-first product grid, brand story, brand principles, and WhatsApp contact section.
- Homepage now displays up to five in-stock products and does not render empty product slots.
- Removed the manually written testimonial quotes from the homepage so the site does not present unverified customer reviews as real.
- Removed the old category image strip and promo tiles that could create empty-looking image panels.
- Updated the global brand palette to Deep Olive, Cocoa/stone neutrals, Bone, and Muted Sage.
- Added bilingual English/Arabic copy to the homepage, key navigation links, footer labels, and cart action labels.
- Updated the root metadata description to avoid an absolute "100% natural" claim.

## Not changed
- Database schema or data
- Admin dashboard
- Product/order APIs
- Cart calculations
- Checkout flow
- Shipping settings
- Authentication/session implementation

## Important implementation note
The homepage uses the existing database product records and displays up to five products where `in_stock` is true. New in-stock products can be managed through the existing admin. The homepage is not connected to a separate hard-coded product list.

## Validation status
Source files were reviewed after editing. Automated lint/build could not be completed in this environment because npm dependencies were not fully installed before the install command timed out. Run `npm ci`, `npm run lint`, and `npm run build` in the project environment before deployment.
