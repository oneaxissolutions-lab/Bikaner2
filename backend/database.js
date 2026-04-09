const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./pos.db");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS Products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price REAL,
    gst REAL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS Orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    total REAL,
    gst_total REAL,
    date TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS Order_Items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    product_id INTEGER,
    qty INTEGER,
    price REAL,
    gst REAL,
    total REAL
  )`);

  // Dummy data
  db.get("SELECT COUNT(*) as count FROM Products", (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO Products (name, price, gst) VALUES ('Ladoo', 20, 5)");
      db.run("INSERT INTO Products (name, price, gst) VALUES ('Barfi', 30, 5)");
    }
  });
});

module.exports = db;