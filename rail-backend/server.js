require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database.");
});

// Test route
app.get("/", (req, res) => {
  res.send("API is working!");
});

// Get all inventory items
app.get("/inventory", (req, res) => {
  db.query("SELECT * FROM inventory", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Get item details by ID
app.get("/inventory/:id", (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM inventory WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0) return res.status(404).json({ error: "Item not found" });
    res.json(results[0]);
  });
});

// Add new inventory item
app.post("/inventory", (req, res) => {
  const {
    vendor, vendor_id, lot_number, item_type, item_material,
    manufacture_date, install_date, warranty_period,
    rail_pole_number, inspector_code, inspection_date, defect_type
  } = req.body;

  const query = `
    INSERT INTO inventory
    (vendor, vendor_id, lot_number, item_type, item_material, manufacture_date, install_date, warranty_period, rail_pole_number, inspector_code, inspection_date, defect_type)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [vendor, vendor_id, lot_number, item_type, item_material, manufacture_date, install_date, warranty_period, rail_pole_number, inspector_code, inspection_date, defect_type];

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Item added successfully", id: result.insertId });
  });
});

// Authenticate inspector
app.post("/auth/inspector", (req, res) => {
  const { password } = req.body;

  // For demo, store password in .env (example: INSPECTOR_PASSWORD=1234)
  if (password === process.env.INSPECTOR_PASSWORD) {
    return res.json({ message: "Authentication successful" });
  } else {
    return res.status(401).json({ error: "Incorrect password" });
  }
});

// Update only inspection details
app.put("/inventory/:id", (req, res) => {
  const id = req.params.id;
  const { inspector_code, inspection_date, defect_type } = req.body;

  const query = `
    UPDATE inventory
    SET inspector_code = ?, inspection_date = ?, defect_type = ?
    WHERE id = ?
  `;
  const values = [inspector_code, inspection_date, defect_type, id];

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Inspection details updated successfully" });
  });
});

// Delete an inventory item
app.delete("/inventory/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM inventory WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Item deleted successfully" });
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
