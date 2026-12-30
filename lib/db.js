import { Pool } from "pg";

let pool;

export function getPool() {
  if (!pool) {
    const connectionString =
      process.env.DATABASE_URL ||
      process.env.DATABASE_URL_UNPOOLED ||
      process.env.POSTGRES_URL;

    if (!connectionString) {
      throw new Error(
        "No database connection. Make sure you've added the Postgres integration in Vercel and set the DATABASE_URL variable."
      );
    }

    const isLocal = /localhost|127\.0\.0\.1/.test(connectionString);
    pool = new Pool({
      connectionString,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pool;
}

// Runs once per warm serverless instance. Idempotent: safe to call every
// request, cheap after the first run in a given instance.
let schemaReady = null;

export async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = initSchema().catch((err) => {
      // Allow a retry on the next call if it failed (e.g. DB not ready yet).
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

async function initSchema() {
  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      price NUMERIC(10,2) NOT NULL DEFAULT 0,
      compare_at_price NUMERIC(10,2),
      category TEXT NOT NULL DEFAULT 'shampoo',
      image_url TEXT,
      in_stock BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
  // Safety net in case this table already existed before compare_at_price was added.
  await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS compare_at_price NUMERIC(10,2);`);
  await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS size_value NUMERIC(10,2);`);
  await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS unit TEXT;`);

  await db.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      public_token TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      governorate TEXT NOT NULL,
      address TEXT NOT NULL,
      notes TEXT,
      items JSONB NOT NULL,
      subtotal NUMERIC(10,2) NOT NULL,
      shipping_fee NUMERIC(10,2) NOT NULL DEFAULT 0,
      total NUMERIC(10,2) NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      admin_email_sent BOOLEAN NOT NULL DEFAULT false,
      customer_email_sent BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  await db.query(
    `
    INSERT INTO settings (key, value) VALUES
      ('whatsapp_number', $1),
      ('shipping_fee', '60'),
      ('admin_notify_email', $2),
      ('store_name', 'Dodo Natural'),
      ('topbar_text', 'Free shipping across Egypt on orders over EGP 500')
    ON CONFLICT (key) DO NOTHING;
  `,
    ["201026439597", "Dodonatural100@gmail.com"]
  );

  const { rows } = await db.query("SELECT COUNT(*)::int AS count FROM products");
  if (rows[0].count === 0) {
    await db.query(`
      INSERT INTO products (name, description, price, compare_at_price, category, in_stock, size_value, unit) VALUES
      ('Nourishing Herbal Shampoo', 'A gentle, sulfate-free shampoo blended with natural herbal extracts to cleanse without stripping moisture.', 250, NULL, 'shampoo', true, NULL, NULL),
      ('Daily Moisture Conditioner', 'Lightweight conditioner that detangles and softens hair with natural plant oils.', 220, NULL, 'conditioner', true, NULL, NULL),
      ('Pure Natural Hair Oil', 'A nourishing oil blend that strengthens hair from root to tip and adds healthy shine.', 260, 320, 'hair-oils', true, NULL, NULL),
      ('Deep Repair Hair Butter', 'An intensive butter treatment for damaged, dry ends — restores softness and strength.', 240, NULL, 'hair-treatments', true, NULL, NULL),
      ('Goat Milk Soap', 'A creamy, moisturizing bar soap made with real goat milk, gentle on sensitive skin.', 150, NULL, 'body-wash-soap', true, NULL, NULL),
      ('Whipped Shea Body Butter', 'Rich, whipped shea butter for deep hydration on dry skin, elbows, and knees.', 190, NULL, 'body-butter-lotion', true, NULL, NULL),
      ('Natural Deodorant', 'Aluminum-free deodorant that keeps you fresh with natural odor-fighting ingredients.', 180, NULL, 'deodorant', true, NULL, NULL),
      ('Daily Face Moisturizer', 'A lightweight, non-greasy moisturizer suitable for all skin types, even sensitive skin.', 200, NULL, 'moisturizer', true, NULL, NULL),
      ('Vitamin C Brightening Serum', 'Evens skin tone and adds a natural glow with regular use.', 300, 380, 'serum', true, NULL, NULL),

      ('Olive Oil', 'Deeply moisturizing and rich in antioxidants. Softens dry skin and adds shine to hair — a timeless multi-purpose oil.', 140, NULL, 'carrier-oils', true, 100, 'ml'),
      ('Argan Oil', 'Lightweight and rich in vitamin E. Tames frizz, nourishes the scalp, and leaves skin feeling silky without residue.', 220, NULL, 'carrier-oils', true, 100, 'ml'),
      ('Jojoba Oil', 'Closely resembles skin''s natural sebum, so it absorbs easily and helps balance oil production for skin and scalp.', 190, NULL, 'carrier-oils', true, 100, 'ml'),
      ('Sweet Almond Oil', 'Gentle and vitamin-rich. Soothes irritation, softens skin, and works well as a lightweight massage oil.', 130, NULL, 'carrier-oils', true, 100, 'ml'),
      ('Castor Oil', 'Thick and nutrient-dense. A favorite for supporting the appearance of fuller-looking hair, brows, and lashes.', 150, NULL, 'carrier-oils', true, 100, 'ml'),
      ('Coconut Oil', 'Deeply penetrating and richly moisturizing for both hair and skin, with a light natural scent.', 120, NULL, 'carrier-oils', true, 100, 'ml'),

      ('Lavender Essential Oil', 'A calming, floral aroma known for soothing skin and supporting relaxation. Always dilute before applying to skin.', 160, NULL, 'essential-oils', true, 10, 'ml'),
      ('Tea Tree Essential Oil', 'A naturally purifying oil popularly used for blemish-prone skin and scalp care. Always dilute before applying to skin.', 150, NULL, 'essential-oils', true, 10, 'ml'),
      ('Rosemary Essential Oil', 'An invigorating herbal scent, widely used in scalp and hair care blends. Always dilute before applying to skin.', 170, NULL, 'essential-oils', true, 10, 'ml'),
      ('Peppermint Essential Oil', 'A cooling, energizing aroma that adds a refreshing lift to any blend. Always dilute before applying to skin.', 140, NULL, 'essential-oils', true, 10, 'ml'),
      ('Eucalyptus Essential Oil', 'A crisp, clarifying scent often used in scalp treatments and steam blends. Always dilute before applying to skin.', 140, NULL, 'essential-oils', true, 10, 'ml'),

      ('Raw Shea Butter', 'Unrefined and richly moisturizing. Soothes dry, irritated skin and softens rough patches like elbows and heels.', 130, NULL, 'raw-butters', true, 200, 'g'),
      ('Cocoa Butter', 'Thick and nourishing with a natural chocolate scent. Helps skin feel firmer and more supple over time.', 140, NULL, 'raw-butters', true, 200, 'g'),
      ('Mango Butter', 'A lighter butter that melts easily into skin, moisturizing without feeling heavy or greasy.', 135, NULL, 'raw-butters', true, 200, 'g');
    `);
  }
}

export async function getProducts({ limit } = {}) {
  await ensureSchema();
  const db = getPool();
  const query = limit
    ? `SELECT * FROM products ORDER BY created_at DESC LIMIT $1`
    : `SELECT * FROM products ORDER BY created_at DESC`;
  const { rows } = await db.query(query, limit ? [limit] : []);
  return rows;
}

// Public storefront collection: only the five newest products marked in stock.
// The admin keeps access to the complete catalogue through getProducts().
export async function getPublicProducts() {
  await ensureSchema();
  const db = getPool();
  const { rows } = await db.query(
    `SELECT * FROM products WHERE in_stock = true ORDER BY created_at DESC, id DESC LIMIT 5`
  );
  return rows;
}

export async function getPublicProductById(id) {
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId) || parsedId <= 0) return null;
  const products = await getPublicProducts();
  return products.find((product) => product.id === parsedId) || null;
}

export async function getProductById(id) {
  await ensureSchema();
  const db = getPool();
  const { rows } = await db.query("SELECT * FROM products WHERE id = $1", [id]);
  return rows[0] || null;
}

export async function getOrders() {
  await ensureSchema();
  const db = getPool();
  const { rows } = await db.query("SELECT * FROM orders ORDER BY created_at DESC");
  return rows;
}

export async function getOrderById(id) {
  await ensureSchema();
  const db = getPool();
  const { rows } = await db.query("SELECT * FROM orders WHERE id = $1", [id]);
  return rows[0] || null;
}

export async function getOrderByToken(token) {
  await ensureSchema();
  const db = getPool();
  const { rows } = await db.query("SELECT * FROM orders WHERE public_token = $1", [token]);
  return rows[0] || null;
}

export async function getSettings() {
  await ensureSchema();
  const db = getPool();
  const { rows } = await db.query("SELECT key, value FROM settings");
  const settings = {};
  for (const row of rows) settings[row.key] = row.value;
  return settings;
}
