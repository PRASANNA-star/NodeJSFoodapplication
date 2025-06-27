const mysql = require("mysql2");

const db2 = mysql.createConnection({
  host: "10.10.15.15",
  user: "prx_time_dev",
  password: "Time@235",
  database: "time_asset_dev",
  port: 6364,
});

db2.connect((err) => {
  if (err) {
    console.error("Error connecting to db2:", err.stack);
    return;
  }
  console.log("Connected to db2 (database2)");
});

module.exports = db2;
