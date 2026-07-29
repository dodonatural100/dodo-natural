"use server";

import { put } from "@vercel/blob";
import { getPool, ensureSchema } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { ALL_CATEGORY_KEYS } from "@/lib/categories";

function parseProductFields(formData) {
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price"));
  const category = String(formData.get("category") || ALL_CATEGORY_KEYS[0]);
  const inStock = formData.get("in_stock") === "on";

  const compareAtRaw = String(formData.get("compare_at_price") || "").trim();
  const compareAtPrice = compareAtRaw ? Number(compareAtRaw) : null;

  if (!name) throw new Error("Product name is required.");
  if (!Number.isFinite(price) || price < 0) throw new Error("Invalid price.");
  if (!ALL_CATEGORY_KEYS.includes(category)) throw new Error("Invalid category.");
  if (compareAtPrice !== null) {
    if (!Number.isFinite(compareAtPrice) || compareAtPrice <= price) {
      throw new Error("The original price must be higher than the current price.");
    }
  }

  return { name, description, price, compareAtPrice, category, inStock };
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
    `INSERT INTO products (name, description, price, compare_at_price, category, image_url, in_stock)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
    [fields.name, fields.description, fields.price, fields.compareAtPrice, fields.category, imageUrl, fields.inStock]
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
      `UPDATE products SET name=$1, description=$2, price=$3, compare_at_price=$4, category=$5, image_url=$6, in_stock=$7 WHERE id=$8`,
      [fields.name, fields.description, fields.price, fields.compareAtPrice, fields.category, newImageUrl, fields.inStock, id]
    );
  } else {
    await db.query(
      `UPDATE products SET name=$1, description=$2, price=$3, compare_at_price=$4, category=$5, in_stock=$6 WHERE id=$7`,
      [fields.name, fields.description, fields.price, fields.compareAtPrice, fields.category, fields.inStock, id]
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
