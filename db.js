// db.js
const mysql = require("mysql2");

const db = mysql.createPool({
  host: "10.10.15.22",
  user: "lunch_app",
  password: "lunch&fct@dev",
  database: "lunch_app_dev",
  port: 4000,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the connection and initialize tables
db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ DB Connection Failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL pool");
  connection.release();

  // Create tables
  const createFoodNeedTable = `
    CREATE TABLE IF NOT EXISTS food_need (
      id INT AUTO_INCREMENT PRIMARY KEY,
      current_d VARCHAR(20) NOT NULL,
      username VARCHAR(100),
      location VARCHAR(100),
      emp_id VARCHAR(50),
      meals VARCHAR(50),
      variety_rice VARCHAR(100),
      UNIQUE KEY unique_emp_date (emp_id, current_d)
    );
  `;

  const createMealVarietyTable = `
    CREATE TABLE IF NOT EXISTS meal_variety (
      id INT AUTO_INCREMENT PRIMARY KEY,
      one VARCHAR(100),
      two VARCHAR(100),
      three VARCHAR(100),
      four VARCHAR(100),
      five VARCHAR(100),
      current_d VARCHAR(20),
      UNIQUE KEY unique_date (current_d)
    );
  `;

  const createFeedbackTable = `
    CREATE TABLE IF NOT EXISTS feedback (
      id INT AUTO_INCREMENT PRIMARY KEY,
      feedback TEXT,
      current_d VARCHAR(20),
      location VARCHAR(100),
      username VARCHAR(100)
    );
  `;

  const createLunchPickupsTable = `
    CREATE TABLE IF NOT EXISTS lunch_pickups (
      id INT AUTO_INCREMENT PRIMARY KEY,
      emp_id VARCHAR(50) NOT NULL,
      username VARCHAR(100) NOT NULL,
      location VARCHAR(100) NOT NULL,
      pickup_date VARCHAR(20) NOT NULL,
      UNIQUE KEY unique_emp_pickup (emp_id, pickup_date)
    );
  `;

  db.query(createFoodNeedTable, (err) => {
    if (err) console.error("❌ food_need table creation failed:", err);
    else console.log("✅ food_need table ready");
  });

  db.query(createMealVarietyTable, (err) => {
    if (err) console.error("❌ meal_variety table creation failed:", err);
    else console.log("✅ meal_variety table ready");
  });

  db.query(createFeedbackTable, (err) => {
    if (err) console.error("❌ feedback table creation failed:", err);
    else console.log("✅ feedback table ready");
  });

  db.query(createLunchPickupsTable, (err) => {
    if (err) console.error("❌ lunch_pickups table creation failed:", err);
    else console.log("✅ lunch_pickups table ready");
  });
});

module.exports = db;
