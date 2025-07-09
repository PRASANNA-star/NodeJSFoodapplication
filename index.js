const db = require("./db");
const db2=require('./db2');
const express = require("express");
const QRCode = require("qrcode");
const bcrypt=require("bcrypt");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());


app.get('/api/server-time', (req, res) => {
  const now = new Date();
  const timeString = now.toTimeString().split(' ')[0]; // "HH:MM:SS"
  res.json({ serverTime: timeString });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Username and password required" });
  }

  console.log("Attempting login for:", username);

  const sqlSelect = "SELECT * FROM USER_LOGIN_DETAILS WHERE username = ?";
  db2.query(sqlSelect, [username], async (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ success: false, message: "Internal server error", error: err.message });
    }

    if (result.length > 0) {
      const user = result[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (isMatch) {
        return res.status(200).json({ success: true, message: "Login successful", user });
      } else {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }
    } else {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });
});


// app.get("/api/getMeal", (req, res) => {
//   var d = new Date().getDate();

//   var m = new Date().getMonth();

//   var y = new Date().getFullYear();

//   var day = new Date().getDay();

//   var str = "";

//   switch (day) {
//     case 0:
//       str += "Sun";

//       break;

//     case 1:
//       str += "Mon";

//       break;

//     case 2:
//       str += "Tue";

//       break;

//     case 3:
//       str += "Wed";

//       break;

//     case 4:
//       str += "Thu";

//       break;

//     case 5:
//       str += "Fri";

//       break;

//     case 6:
//       str += "Sat";

//       break;

//     default:
//       break;
//   }

//   if (m === 11) {
//     m = 12;
//   } else if (m === 0) {
//     m = 1;
//   } else if (m === 1) {
//     m = 2;
//   } else if (m === 2) {
//     m = 3;
//   } else if (m === 3) {
//     m = 4;
//   } else if (m === 4) {
//     m = 5;
//   } else if (m === 5) {
//     m = 6;
//   } else if (m === 6) {
//     m = 7;
//   } else if (m === 7) {
//     m = 8;
//   } else if (m === 8) {
//     m = 9;
//   } else if (m === 9) {
//     m = 10;
//   } else if (m === 10) {
//     m = 11;
//   }

//   const date = String(
//     y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
//   );

//   const current = String(date);

//   const sqlGet = "SELECT * FROM meal_variety WHERE current_d = ?";

//   db.query(sqlGet, [current], (err, result) => {
//     res.send(result);

//     console.log("this is result", result);

//     console.log(err);
//   });
// });


app.get("/api/getMeal", (req, res) => {
  // Read `date` from query string
  const current = req.query.date;

  if (!current) {
    return res.status(400).json({ error: "Date query param is required in format YYYY/MM/DD" });
  }

  const sqlGet = "SELECT * FROM meal_variety WHERE current_d = ?";

  db.query(sqlGet, [current], (err, result) => {
    if (err) {
      console.error("Error querying meal_variety:", err);
      return res.status(500).json({ error: "Database error" });
    }

    console.log("Fetched meal data for:", current);
    res.send(result);
  });
});

app.get("/api/getMeal2", (req, res) => {
  const sqlGet = "SELECT * FROM meal_variety";

  db.query(sqlGet, [], (err, result) => {
    res.send(result);

    console.log("this is result", result);

    console.log(err);
  });
});

//API for Send Feedback
app.post("/api/sendFeedback", (req, res) => {
  var d = new Date().getDate();

  var m = new Date().getMonth();

  var y = new Date().getFullYear();

  var day = new Date().getDay();

  var str = "";

  switch (day) {
    case 0:
      str += "Sun";

      break;

    case 1:
      str += "Mon";

      break;

    case 2:
      str += "Tue";

      break;

    case 3:
      str += "Wed";

      break;

    case 4:
      str += "Thu";

      break;

    case 5:
      str += "Fri";

      break;

    case 6:
      str += "Sat";

      break;

    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const feedback = req.body.feedback;

  const current = String(date);

  const location = req.body.location;

  const username = req.body.username;

  const sqlInsert =
    "INSERT INTO feedback (feedback,current_d,location,username) VALUES (?,?,?,?)";

  db.query(
    sqlInsert,
    [feedback, current, location, username],
    (err, result) => {
      console.log("Result", result);
      console.log("Error", err);
    }
  );
});

//API for getFeedbackcheck ythe user already done it or not
app.get("/api/getCheckFeedback/:username/:location", (req, res) => {
  var d = new Date().getDate();
  var m = new Date().getMonth();
  var y = new Date().getFullYear();
  var day = new Date().getDay();
  var str = "";

  switch (day) {
    case 0:
      str += "Sun";
      break;
    case 1:
      str += "Mon";
      break;
    case 2:
      str += "Tue";
      break;
    case 3:
      str += "Wed";
      break;
    case 4:
      str += "Thu";
      break;
    case 5:
      str += "Fri";
      break;
    case 6:
      str += "Sat";
      break;
    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const current = String(date);

  const location = req.params.location;
  const username = req.params.username;

  const sqlGet =
    "SELECT * FROM feedback WHERE current_d = ? AND location = ? AND username = ?";
  db.query(sqlGet, [current, location], (err, result) => {
    res.send(result);
    console.log("this is result", result);
    console.log(err);
  });
});

//API for common feedback
app.get("/api/getFeedback/:location", (req, res) => {
  var d = new Date().getDate();

  var m = new Date().getMonth();

  var y = new Date().getFullYear();

  var day = new Date().getDay();

  var str = "";

  switch (day) {
    case 0:
      str += "Sun";

      break;

    case 1:
      str += "Mon";

      break;

    case 2:
      str += "Tue";

      break;

    case 3:
      str += "Wed";

      break;

    case 4:
      str += "Thu";

      break;

    case 5:
      str += "Fri";

      break;

    case 6:
      str += "Sat";

      break;

    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const current = String(date);

  const location = req.params.location;

  const sqlGet = "SELECT * FROM feedback WHERE current_d = ? AND location = ?";

  db.query(sqlGet, [current, location], (err, result) => {
    res.send(result);

    console.log("this is result", result);

    console.log(err);
  });
});

app.post("/api/meal", (req, res) => {
  const one = req.body.one;

  const two = req.body.two;

  const three = req.body.three;

  const four = req.body.four;

  const five = req.body.five;

  const current = req.body.current_d;

 const sqlInsert =
    "INSERT INTO meal_variety (one,two,three,four,five,current_d) VALUES (?,?,?,?,?,?)";

  db.query(sqlInsert, [one, two, three, four, five, current], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          message: "Meal for this date has already been filled.",
          error: err
        });
      }

      console.error("Error inserting meal:", err);
      return res.status(500).json({
        message: "Database error",
        error: err
      });
    }

    console.log("Insert result:", result);
    return res.status(200).json({ message: "Meal inserted successfully" });
  });
});

app.get("/api/checkOrder/:username", (req, res) => {
  var d = new Date().getDate();

  var m = new Date().getMonth();

  var y = new Date().getFullYear();

  var day = new Date().getDay();

  var str = "";

  switch (day) {
    case 0:
      str += "Sun";

      break;

    case 1:
      str += "Mon";

      break;

    case 2:
      str += "Tue";

      break;

    case 3:
      str += "Wed";

      break;

    case 4:
      str += "Thu";

      break;

    case 5:
      str += "Fri";

      break;

    case 6:
      str += "Sat";

      break;

    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const current = String(date);

  const username = req.params.username;

  const sqlGet = "SELECT * FROM food_need WHERE current_d = ? AND username = ?";

  db.query(sqlGet, [current, username], (err, result) => {
    res.send(result);

    console.log("this is result", result);

    console.log(err);
  });
});

app.post("/api/mealNeededOrNot", (req, res) => {
  var d = new Date().getDate();
  var m = new Date().getMonth();
  var y = new Date().getFullYear();
  var day = new Date().getDay();
  var str = "";

  switch (day) {
    case 0:
      str += "Sun";
      break;

    case 1:
      str += "Mon";
      break;

    case 2:
      str += "Tue";
      break;

    case 3:
      str += "Wed";
      break;

    case 4:
      str += "Thu";
      break;

    case 5:
      str += "Fri";
      break;

    case 6:
      str += "Sat";
      break;

    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const meals = req.body.meals;
  const variety = req.body.variety;

  const current = String(date);

  const username = req.body.username;

  const location = req.body.location;

  const empId = req.body.empId;

  const sqlInsert =
    "INSERT INTO food_need (current_d,username,location,emp_id,meals,variety_rice) VALUES (?,?,?,?,?,?)";
  // db.query(
  //   sqlInsert,

  //   [current, username, location, empId, meals, variety],

  //   (err, result) => {
  //     console.log("Result", result);

  //     console.log("Error", err);
  //   }
  // );
  db.query(
    //--->Changes done by prasanna
    sqlInsert,
    [current, username, location, empId, meals, variety],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json({
            message: "Meal already submitted for this date.",
          });
        }

        return res.status(500).json({
          message: "Internal Server Error",
          error: err,
        });
      }

      return res.status(200).json({
        message: "Meal submission successful.",
        result,
      });
    }
  );
});

app.get("/api/getMealCount/:location", (req, res) => {
  var d = new Date().getDate();

  var m = new Date().getMonth();

  var y = new Date().getFullYear();

  var day = new Date().getDay();

  var str = "";

  switch (day) {
    case 0:
      str += "Sun";

      break;

    case 1:
      str += "Mon";
      break;
    case 2:
      str += "Tue";
      break;
    case 3:
      str += "Wed";

      break;

    case 4:
      str += "Thu";

      break;

    case 5:
      str += "Fri";

      break;

    case 6:
      str += "Sat";

      break;

    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const current = String(date);

  const location = req.params.location;

  const sqlGet = "SELECT * FROM food_need WHERE current_d = ? AND location = ?";

  var y = 0;
  var x = 0;

  var arr = [];

  db.query(sqlGet, [current, location], (err, result) => {
    console.log(
      "dum",

      result.map((x) => {
        return (y = y + Number(x.meals));
      })
    );
    result.map((y) => {
      return (x = x + Number(y.variety_rice));
    });

    console.log("REsult", result);
    arr.push(y);
    arr.push(x);

    res.send(arr);

    console.log("this is result", result);

    console.log("arr", arr);

    console.log(err);
  });
});

app.post("/api/Othermeal", (req, res) => {
  var d = new Date().getDate();

  var m = new Date().getMonth();

  var y = new Date().getFullYear();

  var day = new Date().getDay();

  var str = "";

  switch (day) {
    case 0:
      str += "Sun";

      break;

    case 1:
      str += "Mon";

      break;

    case 2:
      str += "Tue";

      break;

    case 3:
      str += "Wed";

      break;

    case 4:
      str += "Thu";

      break;

    case 5:
      str += "Fri";

      break;

    case 6:
      str += "Sat";

      break;

    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const other = req.body.other;

  const current = String(date);

  const sqlInsert = "INSERT INTO other_meal (other,current_d) VALUES (?,?)";

  db.query(sqlInsert, [other, current], (err, result) => {
    console.log("Result", result);

    console.log("Error", err);
  });
});

app.get("/api/getOther", (req, res) => {
  var d = new Date().getDate();

  var m = new Date().getMonth();

  var y = new Date().getFullYear();

  var day = new Date().getDay();

  var str = "";

  switch (day) {
    case 0:
      str += "Sun";

      break;

    case 1:
      str += "Mon";

      break;

    case 2:
      str += "Tue";

      break;

    case 3:
      str += "Wed";

      break;

    case 4:
      str += "Thu";

      break;

    case 5:
      str += "Fri";

      break;

    case 6:
      str += "Sat";

      break;

    default:
      break;
  }

  if (m === 11) {
    m = 12;
  } else if (m === 0) {
    m = 1;
  } else if (m === 1) {
    m = 2;
  } else if (m === 2) {
    m = 3;
  } else if (m === 3) {
    m = 4;
  } else if (m === 4) {
    m = 5;
  } else if (m === 5) {
    m = 6;
  } else if (m === 6) {
    m = 7;
  } else if (m === 7) {
    m = 8;
  } else if (m === 8) {
    m = 9;
  } else if (m === 9) {
    m = 10;
  } else if (m === 10) {
    m = 11;
  }

  const date = String(
    y + "/" + `${m <= 9 ? "0" + m : m}` + "/" + `${d <= 9 ? "0" + d : d}`
  );

  const current = String(date);

  const sqlGet = "SELECT other FROM other_meal WHERE current_d = ?";

  db.query(sqlGet, [current], (err, result) => {
    res.send(result);

    console.log("this is result", result);

    console.log(err);
  });
});
function removeDuplicates(array, key1, key2) {
  let unique = {};
  let result = [];
  array &&
    array.forEach((obj) => {
      let key = obj[key1] + "|" + obj[key2];
      if (!unique[key]) {
        result.push(obj);
        unique[key] = true;
      }
    });
  return result;
}
// app.get("/api/getDataForExcel/:location", (req, res) => {
//   const location = req.params.location;

//   const sqlGet = "SELECT * FROM food_need WHERE location = ?";

//   db.query(sqlGet, [location], (err, result) => {
//     let sendResult = removeDuplicates(result, "username", "current_d");
//     res.send(sendResult);
//     console.log("this is result", sendResult);
//     console.log(err);
//   });
// });


// Express route

app.get("/api/getDataForExcel", (req, res) => {
  const { location, startDate, endDate } = req.query;

  const sql = `
    SELECT * FROM food_need 
    WHERE location = ? 
    ${startDate && endDate ? 'AND current_d BETWEEN ? AND ?' : ''}
  `;

  const params = [location];
  if (startDate && endDate) params.push(startDate, endDate);

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).send("Database error");
    const cleaned = removeDuplicates(result, "username", "current_d");
    res.send(cleaned);
  });
});



app.get("/api/lunch/download-qr", async (req, res) => {
  const { location } = req.query;
  if (!location) return res.status(400).json({ error: "location required" });

  try {
    const qrDataURL = await QRCode.toDataURL(location);
    const img = Buffer.from(qrDataURL.split(",")[1], "base64");

    res.writeHead(200, {
      "Content-Type": "image/png",
      "Content-Disposition": `attachment; filename="${location}_qr.png"`,
      "Content-Length": img.length,
    });

    res.end(img);
  } catch (err) {
    res.status(500).json({ error: "Failed to generate QR" });
  }
});

// 2. ✅ Mark lunch as picked (QR Scan POST)
app.post("/api/lunch/markPicked", (req, res) => {
  const { empId, username, location, date } = req.body;
  //   const pickup_date = new Date().toISOString().split("T")[0];

  if (!empId || !username || !location || !date) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const checkQuery = `
    SELECT * FROM lunch_pickups WHERE emp_id = ? AND pickup_date = ?
  `;
  db.query(checkQuery, [empId, date], (err, results) => {
    if (err) return res.status(500).json({ error: "DB error" });

    if (results.length > 0) {
      return res.status(400).json({ message: "Already marked as picked" });
    }

    const insertQuery = `
      INSERT INTO lunch_pickups (emp_id, username, location, pickup_date)
      VALUES (?, ?, ?, ?)
    `;
    db.query(insertQuery, [empId, username, location, date], (err) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      return res.json({ message: "Lunch marked as picked ✅" });
    });
  });
});

// 3. ✅ Get pickups by date and location
app.get("/api/lunch/pickups", (req, res) => {
  const { date, location } = req.query;

  if (!date || !location) {
    return res.status(400).json({ error: "date and location required" });
  }

  const query = `
    SELECT * FROM lunch_pickups WHERE pickup_date = ? AND location = ?
  `;
  db.query(query, [date, location], (err, results) => {
    if (err) return res.status(500).json({ error: "Query error" });
    res.json({ count: results.length, data: results });
  });
});

app.get("/api/checkPickup/:username/:location", (req, res) => {
  const { username, location } = req.params;
  const { date } = req.query;

  const sql = `
    SELECT * FROM lunch_pickups
    WHERE username = ? AND location = ? AND pickup_date = ?
  `;

  db.query(sql, [username, location, date], (err, results) => {
    if (err) {
      console.error("❌ DB error:", err);
      return res.status(500).json({ error: "Internal server error" });
    }

    if (results.length > 0) {
      res.json({ picked: true, data: results[0] });
    } else {
      res.json({ picked: false });
    }
  });
});

// 4. ✅ Report: orders vs pickups
app.get("/api/lunch/report", (req, res) => {
  let { date, location } = req.query;

  if (!date || !location) {
    return res.status(400).json({ error: "date and location required" });
  }

  console.log("date", date);
  console.log(location);
  // Normalize date format

  // Query 1: Count total orders
  const countOrdersQuery = `
    SELECT COUNT(*) AS totalOrders FROM food_need WHERE current_d = ? AND location = ?
  `;

  // Query 2: Count picked up
  const countPickedQuery = `
    SELECT COUNT(*) AS totalPicked FROM lunch_pickups WHERE pickup_date = ? AND location = ?
  `;
console.log("Daaateee",date)
  db.query(countOrdersQuery, [date, location], (err, orderResult) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Order count query error", detail: err });
    console.log("object", orderResult);
    db.query(countPickedQuery, [date, location], (err, pickedResult) => {
      if (err)
        return res
          .status(500)
          .json({ error: "Pickup count query error", detail: err });
      console.log("object1", orderResult);
      res.json({
        totalOrders: orderResult[0].totalOrders,
        totalPicked: pickedResult[0].totalPicked,
        notPicked: orderResult[0].totalOrders - pickedResult[0].totalPicked,
      });
    });
  });
});

app.get("/api/lunch/namereports", (req, res) => {
  let { date, location } = req.query;

  if (!date || !location) {
    return res.status(400).json({ error: "date and location required" });
  }

  // Query 1: Get all who ordered lunch
  const orderedQuery = `
    SELECT username, emp_id FROM food_need WHERE current_d = ? AND location = ?
  `;

  // Query 2: Get all who picked up lunch
  const pickedQuery = `
    SELECT username, emp_id FROM lunch_pickups WHERE pickup_date = ? AND location = ?
  `;

  db.query(orderedQuery, [date, location], (err, orderedResult) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Order list query error", detail: err });
    }

    db.query(pickedQuery, [date, location], (err, pickedResult) => {
      if (err) {
        return res
          .status(500)
          .json({ error: "Pickup list query error", detail: err });
      }

      // Create a Set of emp_ids who picked up lunch
      const pickedEmpIds = new Set(pickedResult.map((emp) => emp.emp_id));

      const notTaken = orderedResult.filter(
        (emp) => !pickedEmpIds.has(emp.emp_id)
      );

      res.json({
        Ordered: orderedResult,
        Taken: pickedResult,
        NotTaken: notTaken,
      });
    });
  });
});


const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
