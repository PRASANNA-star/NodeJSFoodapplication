// dbSchema.js
const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: "127.0.0.1",
//   user: "root",
//   password: "root",
//   database: "lunch_app",
//   port: 3306,
// });

const db = mysql.createConnection({
  host: "10.10.15.22",
  user: "lunch_app",
  password: "lunch&fct@dev",
  database: "lunch_app_dev",
  port: 4000,
});

db.connect((err) => {
  if (err) {
    console.error("DB Connection Failed:", err);
    return;
  }
  console.log("Connected to DB ✅");

  // Table 1: food_need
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

  // Table 2: meal_variety
  const createMealVarietyTable = `
    CREATE TABLE IF NOT EXISTS meal_variety (
      id INT AUTO_INCREMENT PRIMARY KEY,
      one VARCHAR(100),
      two VARCHAR(100),
      three VARCHAR(100),
      four VARCHAR(100),
      five VARCHAR(100),
      current_d VARCHAR(20)
    );
  `;

  // Table 3: feedback
  const createFeedbackTable = `
    CREATE TABLE IF NOT EXISTS feedback (
      id INT AUTO_INCREMENT PRIMARY KEY,
      feedback TEXT,
      current_d VARCHAR(20),
      location VARCHAR(100),
      username VARCHAR(100)
    );
  `;

  // Table 4: other_meal
  const createOtherMealTable = `
    CREATE TABLE IF NOT EXISTS other_meal (
      id INT AUTO_INCREMENT PRIMARY KEY,
      other TEXT,
      current_d VARCHAR(20)
    );
  `;
  // Table 5: lunch_pickups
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

db.query(createLunchPickupsTable, (err) => {
  if (err) console.error("lunch_pickups table creation failed:", err);
  else console.log("✅ lunch_pickups table ready");
});


  db.query(createFoodNeedTable, (err) => {
    if (err) console.error("food_need table creation failed:", err);
    else console.log("✅ food_need table ready");
  });

  db.query(createMealVarietyTable, (err) => {
    if (err) console.error("meal_variety table creation failed:", err);
    else console.log("✅ meal_variety table ready");
  });

  db.query(createFeedbackTable, (err) => {
    if (err) console.error("feedback table creation failed:", err);
    else console.log("✅ feedback table ready");
  });

  db.query(createOtherMealTable, (err) => {
    if (err) console.error("other_meal table creation failed:", err);
    else console.log("✅ other_meal table ready");
  });
});

module.exports = db;
