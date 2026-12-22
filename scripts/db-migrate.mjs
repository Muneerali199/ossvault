// Apply db/schema.sql to Neon Postgres.
// Run with: npm run db:migrate  (loads .env via node --env-file)
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error("Missing DATABASE_URL / DATABASE_URL_UNPOOLED in .env");
  process.exit(1);
}

const sql = neon(url);
const raw = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");
const statements = raw
  .split("\n")
  .filter((line) => !line.trim().startsWith("--"))
  .join("\n")
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);

let applied = 0;
for (const statement of statements) {
  try {
    await sql.query(statement);
    applied += 1;
  } catch (error) {
    console.error(`Failed statement:\n${statement.slice(0, 160)}\n`, error);
    process.exit(1);
  }
}
console.log(`Applied ${applied} statements to Neon Postgres.`);
