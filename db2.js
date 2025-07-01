// db2.js
const mysql = require("mysql2");

const db2 = mysql.createPool({
  host: "10.10.15.15",
  user: "prx_time_dev",
  password: "Time@235",
  database: "time_asset_dev",
  port: 6364,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Proper way to check connection
db2.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Error connecting to db2:", err.stack);
    return;
  }
  console.log("✅ Connected to db2 (time_asset_dev)");
  connection.release(); // Release the connection back to the pool
});

module.exports = db2;
