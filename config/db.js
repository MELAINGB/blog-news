const path = require('path');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');

const db = new Database(path.join(__dirname, '..', 'database.db'));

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

const addUser = db.prepare(
  'INSERT OR IGNORE INTO users (username, password, role) VALUES (?, ?, ?)'
);

// C1 : l'admin n'est plus en dur — il vient de l'environnement, haché
if (process.env.ADMIN_USER && process.env.ADMIN_PASSWORD) {
  addUser.run(process.env.ADMIN_USER, bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10), 'admin');
}
// utilisateur de test (haché)
addUser.run('alice', bcrypt.hashSync('alice123', 10), 'user');

module.exports = db;