import db from '../../config/database.js';

const tableExists = async (tableName) => {
  const [rows] = await db.execute(
    `SELECT COUNT(*) AS count
     FROM information_schema.tables
     WHERE table_schema = DATABASE()
       AND table_name = ?`,
    [tableName],
  );
  return rows[0]?.count > 0;
};

const columnExists = async (tableName, columnName) => {
  const [rows] = await db.execute(
    `SELECT COUNT(*) AS count
     FROM information_schema.columns
     WHERE table_schema = DATABASE()
       AND table_name = ?
       AND column_name = ?`,
    [tableName, columnName],
  );
  return rows[0]?.count > 0;
};

const safeCount = async (tableName, whereClause = '', values = []) => {
  if (!(await tableExists(tableName))) {
    return 0;
  }

  const [rows] = await db.execute(
    `SELECT COUNT(*) AS count FROM \`${tableName}\` ${whereClause}`,
    values,
  );

  return Number(rows[0]?.count || 0);
};

const getDateCounts = async (tableName, columnName, days = 7) => {
  if (!(await tableExists(tableName)) || !(await columnExists(tableName, columnName))) {
    return [];
  }

  const [rows] = await db.execute(
    `SELECT DATE(\`${columnName}\`) AS date, COUNT(*) AS count
     FROM \`${tableName}\`
     WHERE \`${columnName}\` >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
     GROUP BY DATE(\`${columnName}\`)
     ORDER BY DATE(\`${columnName}\`)`,
    [days - 1],
  );

  return rows.map((row) => ({ date: row.date, count: Number(row.count) }));
};

const getRecentActivityLogs = async () => {
  if (!(await tableExists('activity_logs'))) {
    return [];
  }

  const [rows] = await db.execute(
    `SELECT CONCAT(COALESCE(a.modul, ''), ' - ', COALESCE(a.aksi, '')) AS activity, u.nama_lengkap AS user, a.created_at
     FROM activity_logs a
     LEFT JOIN users u ON u.id = a.user_id
     ORDER BY a.created_at DESC
     LIMIT 10`,
  );

  return rows.map((row) => ({
    activity: row.activity || 'Aktivitas sistem',
    user: row.user || 'Sistem',
    created_at: row.created_at,
  }));
};

export default {
  tableExists,
  columnExists,
  safeCount,
  getDateCounts,
  getRecentActivityLogs,
};
