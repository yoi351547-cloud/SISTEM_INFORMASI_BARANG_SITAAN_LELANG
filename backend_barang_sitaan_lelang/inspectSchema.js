const mysql = require("mysql2/promise");
(async () => {
  const c = await mysql.createConnection({ host: "localhost", user: "root", password: "", database: "sistem_barang_sitaan_lelang" });
  const [tables] = await c.execute("SELECT table_name FROM information_schema.tables WHERE table_schema=DATABASE() ORDER BY table_name");
  console.log("TABLES:\n" + tables.map((r) => r.TABLE_NAME).join("\n"));
  const [cols] = await c.execute("SELECT table_name,column_name FROM information_schema.columns WHERE table_schema=DATABASE() AND column_name IN ('created_at','createdAt') ORDER BY table_name");
  console.log("\nCREATED COLUMNS:\n" + cols.map((r) => `${r.TABLE_NAME}.${r.COLUMN_NAME}`).join("\n"));
  await c.end();
})().catch((e) => { console.error(e); process.exit(1); });
