// 1. Inscription et connexion
// POST /api/register, POST /api/login, POST /api/logout, GET /api/me

const express = require('express');
const db = require('../../config/db');
const { validerInscription, validerConnexion } = require('../middlewares/validation');

const router = express.Router();

router.post('/register', validerInscription, (req, res) => {
  const { username, password } = req.body;
  const existe = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existe) {
    return res.status(409).json({ error: 'Cet identifiant est déjà pris.' });
  }
  const result = db.prepare(
    'INSERT INTO users (username, password, role) VALUES (?, ?, ?)'
  ).run(username, password, 'user');
  req.session.user = { id: result.lastInsertRowid, username, role: 'user' };
  res.status(201).json(req.session.user);
});

router.post('/login', validerConnexion, (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || user.password !== password) {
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
