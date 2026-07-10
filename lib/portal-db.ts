import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

/* Restaurant Direct owner-portal store (demo MVP).
   Separate DB from website enquiries. Prices stored in pence. */

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "restaurant.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS menu_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price_p INTEGER NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    channel TEXT NOT NULL,             -- online | table | terminal
    table_no TEXT,
    status TEXT NOT NULL DEFAULT 'new',-- new | preparing | ready | served
    total_p INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS order_items (
    order_id INTEGER NOT NULL,
    item_id INTEGER NOT NULL,
    qty INTEGER NOT NULL,
    price_p INTEGER NOT NULL
  );
`);

/* ── Seed once ─────────────────────────────────────────────── */
const count = (db.prepare("SELECT COUNT(*) c FROM menu_items").get() as { c: number }).c;
if (count === 0) {
  const items: [string, string, number, number][] = [
    ["Wood-Fired Margherita", "Pizza", 1150, 24],
    ["Diavola", "Pizza", 1290, 18],
    ["Truffle Rigatoni", "Pasta", 1420, 12],
    ["Crab Linguine", "Pasta", 1580, 8],
    ["Chargrilled Salmon", "Mains", 1690, 10],
    ["Herb Chicken Supreme", "Mains", 1490, 14],
    ["Burrata & Heritage Tomato", "Starters", 890, 16],
    ["Crispy Calamari", "Starters", 950, 4],
    ["Tiramisu", "Desserts", 690, 20],
    ["Basque Cheesecake", "Desserts", 720, 3],
    ["San Pellegrino 500ml", "Drinks", 320, 48],
    ["House Lemonade", "Drinks", 380, 30],
  ];
  const ins = db.prepare(
    "INSERT INTO menu_items (name, category, price_p, stock) VALUES (?,?,?,?)"
  );
  for (const it of items) ins.run(...it);

  // ~28 orders spread across today so the dashboard looks alive
  const insOrder = db.prepare(
    `INSERT INTO orders (channel, table_no, status, total_p, created_at)
     VALUES (?,?,?,?, datetime('now', ?))`
  );
  const insOi = db.prepare(
    "INSERT INTO order_items (order_id, item_id, qty, price_p) VALUES (?,?,?,?)"
  );
  const channels = ["online", "table", "terminal"];
  for (let i = 0; i < 28; i++) {
    const minsAgo = Math.floor(Math.random() * 600) + 5;
    const ch = channels[i % 3];
    const picks = [1 + (i % 12), 1 + ((i * 5 + 3) % 12)];
    let total = 0;
    const lines: [number, number, number][] = picks.map((id, j) => {
      const qty = 1 + ((i + j) % 2);
      const price = items[id - 1][2];
      total += qty * price;
      return [id, qty, price];
    });
    const status = minsAgo < 12 ? "new" : minsAgo < 25 ? "preparing" : minsAgo < 40 ? "ready" : "served";
    const r = insOrder.run(ch, ch === "table" ? String(2 + (i % 14)) : null, status, total, `-${minsAgo} minutes`);
    for (const [id, qty, price] of lines) insOi.run(r.lastInsertRowid, id, qty, price);
  }
}

/* ── Queries ───────────────────────────────────────────────── */

export type MenuItem = {
  id: number; name: string; category: string;
  price_p: number; stock: number; active: 0 | 1;
};
export type Order = {
  id: number; channel: string; table_no: string | null;
  status: "new" | "preparing" | "ready" | "served";
  total_p: number; created_at: string; items?: string;
};

export const listMenu = () =>
  db.prepare("SELECT * FROM menu_items ORDER BY category, name").all() as MenuItem[];

export const upsertMenuItem = (m: Partial<MenuItem> & { id?: number }) => {
  if (m.id) {
    db.prepare(
      `UPDATE menu_items SET
         name = COALESCE(@name, name),
         category = COALESCE(@category, category),
         price_p = COALESCE(@price_p, price_p),
         stock = COALESCE(@stock, stock),
         active = COALESCE(@active, active)
       WHERE id = @id`
    ).run({ name: null, category: null, price_p: null, stock: null, active: null, ...m });
    return m.id;
  }
  const r = db.prepare(
    "INSERT INTO menu_items (name, category, price_p, stock) VALUES (@name,@category,@price_p,@stock)"
  ).run({ stock: 0, ...m });
  return Number(r.lastInsertRowid);
};

export const listOrders = (activeOnly = false) =>
  db.prepare(
    `SELECT o.*, (
       SELECT group_concat(oi.qty || '× ' || m.name, ' · ')
       FROM order_items oi JOIN menu_items m ON m.id = oi.item_id
       WHERE oi.order_id = o.id
     ) AS items
     FROM orders o
     ${activeOnly ? "WHERE o.status != 'served'" : ""}
     ORDER BY o.created_at DESC LIMIT 60`
  ).all() as Order[];

export const setOrderStatus = (id: number, status: string) =>
  db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, id);

export function summary() {
  const today = db.prepare(
    `SELECT COUNT(*) n, COALESCE(SUM(total_p),0) rev FROM orders
     WHERE date(created_at) = date('now')`
  ).get() as { n: number; rev: number };
  const hourly = db.prepare(
    `SELECT strftime('%H', created_at) h, SUM(total_p) rev FROM orders
     WHERE date(created_at) = date('now') GROUP BY h ORDER BY h`
  ).all() as { h: string; rev: number }[];
  const top = db.prepare(
    `SELECT m.name, SUM(oi.qty) sold FROM order_items oi
     JOIN orders o ON o.id = oi.order_id JOIN menu_items m ON m.id = oi.item_id
     WHERE date(o.created_at) = date('now')
     GROUP BY m.id ORDER BY sold DESC LIMIT 5`
  ).all() as { name: string; sold: number }[];
  const lowStock = db.prepare(
    "SELECT id, name, stock FROM menu_items WHERE stock <= 5 AND active = 1 ORDER BY stock"
  ).all() as { id: number; name: string; stock: number }[];
  return {
    todayOrders: today.n,
    todayRevenue_p: today.rev,
    aov_p: today.n ? Math.round(today.rev / today.n) : 0,
    commissionSaved_p: Math.round(today.rev * 0.2),
    hourly, top, lowStock,
  };
}
