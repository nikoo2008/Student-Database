const express = require("express");
const mysql = require("mysql2");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serve frontend files

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // set if you added one in XAMPP
  database: "studentdb",
});
db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("Connected to MySQL");
});

// Root route → serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Insert student
app.post("/add", (req, res) => {
  const { regno, mark, result } = req.body; // Extract data from request body
  db.query(
    "INSERT INTO students (regno, mark, result) VALUES (?, ?, ?)",
    [regno, mark, result],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Student added successfully");
    },
  );
});

// Fetch students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});
app.listen(3000, () => console.log("Server running on http://localhost:3000"));