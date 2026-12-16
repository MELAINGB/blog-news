const db = require('./config/db');

console.log(db.prepare('SELECT * FROM users').all());