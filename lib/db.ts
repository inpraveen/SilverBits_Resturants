import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

/* SQLite lead store. Lives in ./data/enquiries.db (gitignored).
   Fine for local/VPS MVP demos; swap for Postgres/Supabase before
   deploying to serverless hosts where the filesystem is ephemeral. */

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "enquiries.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    business TEXT,
    interest TEXT,
    message TEXT,
    source TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export type Enquiry = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  business: string | null;
  interest: string | null;
  message: string | null;
  source: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
};

export function insertEnquiry(e: {
  name: string;
  email: string;
  phone?: string;
  business?: string;
  interest?: string;
  message?: string;
  source?: string;
}) {
  return db
    .prepare(
      `INSERT INTO enquiries (name, email, phone, business, interest, message, source)
       VALUES (@name, @email, @phone, @business, @interest, @message, @source)`
    )
    .run({
      phone: null,
      business: null,
      interest: null,
      message: null,
      source: null,
      ...e,
    });
}

export function listEnquiries(): Enquiry[] {
  return db
    .prepare(`SELECT * FROM enquiries ORDER BY created_at DESC`)
    .all() as Enquiry[];
}

export function updateStatus(id: number, status: string) {
  return db
    .prepare(`UPDATE enquiries SET status = ? WHERE id = ?`)
    .run(status, id);
}

export function deleteEnquiry(id: number) {
  return db.prepare(`DELETE FROM enquiries WHERE id = ?`).run(id);
}
