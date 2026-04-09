const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '../../../data/shop.db');

const db = new Database(dbPath);

// Table create (first time)
db.prepare(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price REAL
  )
`).run();

// Dummy data insert
const count = db.prepare("SELECT COUNT(*) as c FROM products").get();

if (count.c === 0) {
  const insert = db.prepare("INSERT INTO products (name, price) VALUES (?, ?)");

  insert.run("Ladoo", 20);
  insert.run("Barfi", 30);
  insert.run("Jalebi", 25);
}

module.exports = db;