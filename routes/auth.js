const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Afficher le formulaire d'inscription
router.get('/register', (req, res) => {
  res.render('register', { error: null });
});

// Traiter l'inscription
router.post('/register', (req, res) => {
  const { username, password } = req.body;
  try {
    const info = db.prepare(
      'INSERT INTO users (username, password, role) VALUES (?, ?, ?)'
    ).run(username, password, 'user');
    req.session.user = { id: info.lastInsertRowid, username, role: 'user' }; // connexion auto
    res.redirect('/');
  } catch (e) {
    res.render('register', { error: "Ce nom d'utilisateur est déjà pris." });
  }
});

// Afficher le formulaire de connexion
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Traiter la connexion (comparaison en clair : volontaire)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare(
    'SELECT * FROM users WHERE username = ? AND password = ?'
  ).get(username, password);
  if (!user) return res.render('login', { error: 'Identifiants incorrects.' });
  req.session.user = { id: user.id, username: user.username, role: user.role };
  res.redirect('/');
});

// Déconnexion
router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

module.exports = router;