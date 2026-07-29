// Product taxonomy for Dodo Natural. Each product stores its leaf
// subcategory key in `category`. Top-level sections group subcategories
// for navigation (mega-menu) and category landing pages.

export const NAV_STRUCTURE = [
  {
    key: "hair-care",
    label: "Hair Care",
    subcategories: [
      { key: "shampoo", label: "Shampoo" },
      { key: "conditioner", label: "Conditioner" },
      { key: "hair-oils", label: "Hair Oils" },
      { key: "hair-treatments", label: "Hair Butters & Treatments" },
    ],
  },
  {
    key: "body-care",
    label: "Body Care",
    subcategories: [
      { key: "body-wash-soap", label: "Body Wash & Soap" },
      { key: "body-butter-lotion", label: "Body Butter & Lotion" },
      { key: "deodorant", label: "Deodorant" },
    ],
  },
  {
    key: "face-care",
    label: "Face Care",
    subcategories: [
      { key: "cleanser", label: "Cleanser" },
      { key: "moisturizer", label: "Moisturizer" },
      { key: "serum", label: "Serum" },
    ],
  },
  {
    key: "ingredients",
    label: "Ingredients",
    subcategories: [
      { key: "carrier-oils", label: "Carrier Oils" },
      { key: "essential-oils", label: "Essential Oils" },
      { key: "raw-butters", label: "Butters" },
    ],
  },
];

// Flat lookup: subcategory key -> { label, sectionKey, sectionLabel }
export const CATEGORY_LOOKUP = {};
for (const section of NAV_STRUCTURE) {
  for (const sub of section.subcategories) {
    CATEGORY_LOOKUP[sub.key] = {
      label: sub.label,
      sectionKey: section.key,
      sectionLabel: section.label,
    };
  }
}

export const ALL_CATEGORY_KEYS = Object.keys(CATEGORY_LOOKUP);

export function categoryLabel(key) {
  return CATEGORY_LOOKUP[key]?.label || key;
}
