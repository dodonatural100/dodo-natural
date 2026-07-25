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
        "لا يوجد اتصال بقاعدة البيانات. تأكدي إنك ضفتي Postgres Integration من Vercel وحطيتي متغير DATABASE_URL."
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
      category TEXT NOT NULL DEFAULT 'skin',
      image_url TEXT,
      in_stock BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
  // Safety net in case this table already existed before compare_at_price was added.
  await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS compare_at_price NUMERIC(10,2);`);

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
      status TEXT NOT NULL DEFAULT 'جديد',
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
      ('store_name', 'Dodo Natural')
    ON CONFLICT (key) DO NOTHING;
  `,
    ["201026439597", "Dodonatural100@gmail.com"]
  );

  const { rows } = await db.query("SELECT COUNT(*)::int AS count FROM products");
  if (rows[0].count === 0) {
    await db.query(`
      INSERT INTO products (name, description, price, compare_at_price, category, in_stock) VALUES
      ('زيت الشعر الطبيعي', 'خلطة زيوت طبيعية لتقوية الشعر من الجذور، وتقليل التساقط، وإضافة لمعان صحي.', 250, NULL, 'hair', true),
      ('كريم ترطيب البشرة', 'ترطيب عميق بمكونات طبيعية خالصة، يناسب جميع أنواع البشرة حتى الحساسة.', 180, NULL, 'skin', true),
      ('ماسك الشعر المغذي', 'ماسك أسبوعي لتغذية الشعر الجاف والمتقصف من الجذور لحد الأطراف.', 220, 280, 'hair', true),
      ('سيروم فيتامين سي', 'يوحد لون البشرة ويمنحها إشراقة طبيعية مع الاستخدام المنتظم.', 300, 380, 'skin', true),
      ('زبدة الشيا الخام', 'مرطب طبيعي مكثف للبشرة الجافة والمناطق الخشنة مثل الكوعين والركبتين.', 150, NULL, 'skin', true),
      ('سبراي حماية الشعر', 'حماية من حرارة الأدوات ولمعان فوري بدون دهنية أو تراكم.', 195, NULL, 'hair', true);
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
