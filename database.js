const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");
const dbDir = path.resolve(__dirname);
const dbPath = path.join(dbDir, "chowcini.db");

const initDb = !fs.existsSync(dbPath);
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("DB ERR", err);
  else console.log("Connected to sqlite at", dbPath);
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    role TEXT DEFAULT 'standard'
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS tips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    track TEXT,
    race_time TEXT,
    tip_text TEXT,
    odds TEXT,
    date TEXT
  )`);

  if (initDb) {
    db.run(`INSERT OR IGNORE INTO users (id, name, email, role) VALUES (1, 'Admin Chowcini', 'admin@chowcini.example', 'admin')`);
    const today = new Date().toISOString().slice(0,10);
    db.run(`INSERT INTO tips (track, race_time, tip_text, odds, date) VALUES (?,?,?,?,?)`, ['Doomben','13:45','Back #4 to win — looks fit','3.5', today]);
    db.run(`INSERT INTO tips (track, race_time, tip_text, odds, date) VALUES (?,?,?,?,?)`, ['Rosehill','15:30','Each-way #2, watch the market','6.0', today]);
  }
});

module.exports = db;
