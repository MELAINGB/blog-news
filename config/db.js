const path = require('path');
const Database = require('better-sqlite3');

// Ouvre le fichier de base de données (il est créé s'il n'existe pas)
const db = new Database(path.join(__dirname, '..', 'database.db'));

// Création des tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS annonces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titre TEXT NOT NULL,
    description TEXT NOT NULL,
    prix REAL NOT NULL,
    user_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Comptes de test, ajoutés seulement s'ils n'existent pas déjà
const addUser = db.prepare(
  'INSERT OR IGNORE INTO users (username, password, role) VALUES (?, ?, ?)'
);
addUser.run('admin', 'admin123', 'admin');
addUser.run('alice', 'alice123', 'user');

module.exports = db;