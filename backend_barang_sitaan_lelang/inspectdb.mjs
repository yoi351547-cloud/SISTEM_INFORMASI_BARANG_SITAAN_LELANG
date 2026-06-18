import mysql from 'mysql2/promise';
const pool = mysql.createPool({ host:'localhost', user:'root', password:'', database:'sistem_barang_sitaan_lelang', waitForConnections:true, connectionLimit:5, queueLimit:0, timezone:'Z'});
const [tables] = await pool.query('SHOW TABLES');
console.log('tables', tables.map(r => Object.values(r)[0]));
const showCols = async (table) => {
  const [cols] = await pool.query(`SHOW COLUMNS FROM \`${table}\``);
  console.log('\n' + table, cols.map(c => ({Field:c.Field, Type:c.Type})));
};
for (const table of ['lelang','barang','pembayaran','users','activity_logs']) {
  try { await showCols(table); } catch(e) { console.log('missing', table, e.message); }
}
await pool.end();
