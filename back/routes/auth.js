// 1. Inscription et connexion
// POST /api/register, POST /api/login, POST /api/logout, GET /api/me

const express = require('express');
const db = require('../../config/db');

const router = express.Router();
const bcrypt = require('bcryptjs');


router.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Identifiant et mot de passe requis.' });
  }
  const existe = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existe) {
    return res.status(409).json({ error: 'Cet identifiant est déjà pris.' });
  }
  const result = db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)')
  .run(username, bcrypt.hashSync(password, 10), 'user');
  req.session.user = { id: result.lastInsertRowid, username, role: 'user' };
  res.status(201).json(req.session.user);
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
if (!user || !bcrypt.compareSync(password, user.password)) {
  return res.status(401).json({ error: 'Identifiant ou mot de passe incorrect.' });
}
  req.session.user = { id: user.id, username: user.username, role: user.role };
  res.json(req.session.user);
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// Qui est connecté ? (null si personne)
router.get('/me', (req, res) => {
  res.json(req.session.user || null);
});

module.exports = router;
