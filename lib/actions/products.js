"use server";

import { put } from "@vercel/blob";
import { getPool, ensureSchema } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { ALL_CATEGORY_KEYS } from "@/lib/categories";

const VALID_UNITS = ["ml", "g"];

function parseProductFields(formData) {
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price"));
  const category = String(formData.get("category") || ALL_CATEGORY_KEYS[0]);
  const inStock = formData.get("in_stock") === "on";

  const compareAtRaw = String(formData.get("compare_at_price") || "").trim();
  const compareAtPrice = compareAtRaw ? Number(compareAtRaw) : null;

  const unitRaw = String(formData.get("unit") || "").trim();
  const unit = VALID_UNITS.includes(unitRaw) ? unitRaw : null;
  const sizeRaw = String(formData.get("size_value") || "").trim();
  const sizeValue = sizeRaw ? Number(sizeRaw) : null;

  if (!name) throw new Error("Product name is required.");
  if (!Number.isFinite(price) || price < 0) throw new Error("Invalid price.");
  if (!ALL_CATEGORY_KEYS.includes(category)) throw new Error("Invalid category.");
  if (compareAtPrice !== null) {
    if (!Number.isFinite(compareAtPrice) || compareAtPrice <= price) {
      throw new Error("The original price must be higher than the current price.");
    }
  }
  if (sizeValue !== null && (!Number.isFinite(sizeValue) || sizeValue <= 0)) {
    throw new Error("Invalid size.");
  }

  return { name, description, price, compareAtPrice, category, inStock, unit, sizeValue };
}

async function uploadImageIfPresent(formData) {
  const file = formData.get("image");
  if (!file || typeof file === "string" || file.size === 0) return null;

  const safeName = file.name?.replace(/[^a-zA-Z0-9.\-_]/g, "-") || "image";
  const blob = await put(`products/${Date.now()}-${safeName}`, file, {
    access: "public",
  });
  return blob.url;
}

export async function createProduct(formData) {
  await requireAdmin();
  await ensureSchema();

  const fields = parseProductFields(formData);
  const imageUrl = await uploadImageIfPresent(formData);

  const db = getPool();
  const { rows } = await db.query(
    `INSERT INTO products (name, description, price, compare_at_price, category, image_url, in_stock, unit, size_value)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id`,
    [fields.name, fields.description, fields.price, fields.compareAtPrice, fields.category, imageUrl, fields.inStock, fields.unit, fields.sizeValue]
  );

  return { success: true, id: rows[0].id };
}

export async function updateProduct(id, formData) {
  await requireAdmin();
  await ensureSchema();

  const fields = parseProductFields(formData);
  const newImageUrl = await uploadImageIfPresent(formData);

  const db = getPool();
  if (newImageUrl) {
    await db.query(
      `UPDATE products SET name=$1, description=$2, price=$3, compare_at_price=$4, category=$5, image_url=$6, in_stock=$7, unit=$8, size_value=$9 WHERE id=$10`,
      [fields.name, fields.description, fields.price, fields.compareAtPrice, fields.category, newImageUrl, fields.inStock, fields.unit, fields.sizeValue, id]
    );
  } else {
    await db.query(
      `UPDATE products SET name=$1, description=$2, price=$3, compare_at_price=$4, category=$5, in_stock=$6, unit=$7, size_value=$8 WHERE id=$9`,
      [fields.name, fields.description, fields.price, fields.compareAtPrice, fields.category, fields.inStock, fields.unit, fields.sizeValue, id]
    );
  }

  return { success: true };
}

export async function deleteProduct(id) {
  await requireAdmin();
  await ensureSchema();
  const db = getPool();
  await db.query("DELETE FROM products WHERE id=$1", [id]);
  return { success: true };
}

const STARTER_INGREDIENTS = [
  { name: "Olive Oil", description: "Deeply moisturizing and rich in antioxidants. Softens dry skin and adds shine to hair — a timeless multi-purpose oil.", price: 140, category: "carrier-oils", size_value: 100, unit: "ml" },
  { name: "Argan Oil", description: "Lightweight and rich in vitamin E. Tames frizz, nourishes the scalp, and leaves skin feeling silky without residue.", price: 220, category: "carrier-oils", size_value: 100, unit: "ml" },
  { name: "Jojoba Oil", description: "Closely resembles skin's natural sebum, so it absorbs easily and helps balance oil production for skin and scalp.", price: 190, category: "carrier-oils", size_value: 100, unit: "ml" },
  { name: "Sweet Almond Oil", description: "Gentle and vitamin-rich. Soothes irritation, softens skin, and works well as a lightweight massage oil.", price: 130, category: "carrier-oils", size_value: 100, unit: "ml" },
  { name: "Castor Oil", description: "Thick and nutrient-dense. A favorite for supporting the appearance of fuller-looking hair, brows, and lashes.", price: 150, category: "carrier-oils", size_value: 100, unit: "ml" },
  { name: "Coconut Oil", description: "Deeply penetrating and richly moisturizing for both hair and skin, with a light natural scent.", price: 120, category: "carrier-oils", size_value: 100, unit: "ml" },
  { name: "Lavender Essential Oil", description: "A calming, floral aroma known for soothing skin and supporting relaxation. Always dilute before applying to skin.", price: 160, category: "essential-oils", size_value: 10, unit: "ml" },
  { name: "Tea Tree Essential Oil", description: "A naturally purifying oil popularly used for blemish-prone skin and scalp care. Always dilute before applying to skin.", price: 150, category: "essential-oils", size_value: 10, unit: "ml" },
  { name: "Rosemary Essential Oil", description: "An invigorating herbal scent, widely used in scalp and hair care blends. Always dilute before applying to skin.", price: 170, category: "essential-oils", size_value: 10, unit: "ml" },
  { name: "Peppermint Essential Oil", description: "A cooling, energizing aroma that adds a refreshing lift to any blend. Always dilute before applying to skin.", price: 140, category: "essential-oils", size_value: 10, unit: "ml" },
  { name: "Eucalyptus Essential Oil", description: "A crisp, clarifying scent often used in scalp treatments and steam blends. Always dilute before applying to skin.", price: 140, category: "essential-oils", size_value: 10, unit: "ml" },
  { name: "Raw Shea Butter", description: "Unrefined and richly moisturizing. Soothes dry, irritated skin and softens rough patches like elbows and heels.", price: 130, category: "raw-butters", size_value: 200, unit: "g" },
  { name: "Cocoa Butter", description: "Thick and nourishing with a natural chocolate scent. Helps skin feel firmer and more supple over time.", price: 140, category: "raw-butters", size_value: 200, unit: "g" },
  { name: "Mango Butter", description: "A lighter butter that melts easily into skin, moisturizing without feeling heavy or greasy.", price: 135, category: "raw-butters", size_value: 200, unit: "g" },
];

export async function seedIngredientProducts() {
  await requireAdmin();
  await ensureSchema();
  const db = getPool();

  const { rows: existing } = await db.query("SELECT name FROM products WHERE category IN ('carrier-oils','essential-oils','raw-butters')");
  const existingNames = new Set(existing.map((r) => r.name));

  const toInsert = STARTER_INGREDIENTS.filter((i) => !existingNames.has(i.name));
  for (const item of toInsert) {
    await db.query(
      `INSERT INTO products (name, description, price, category, in_stock, size_value, unit) VALUES ($1,$2,$3,$4,true,$5,$6)`,
      [item.name, item.description, item.price, item.category, item.size_value, item.unit]
    );
  }

  return { success: true, added: toInsert.length, skipped: STARTER_INGREDIENTS.length - toInsert.length };
}
