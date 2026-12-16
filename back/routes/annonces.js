const express = require('express');
const db = require('../../config/db');
const { requireLogin } = require('../middlewares/auth');

const router = express.Router();

router.get('/', (req, res) => {
  const annonces = db.prepare(`
    SELECT annonces.*, users.username AS auteur
    FROM annonces JOIN users ON users.id = annonces.user_id
    ORDER BY annonces.id DESC
  `).all();
  res.json(annonces);
});

router.get('/:id', (req, res) => {
  const annonce = db.prepare(`
    SELECT annonces.*, users.username AS auteur
    FROM annonces JOIN users ON users.id = annonces.user_id
    WHERE annonces.id = ?
  `).get(req.params.id);
  if (!annonce) return res.status(404).json({ error: 'Annonce introuvable.' });
  res.json(annonce);
});

router.post('/', requireLogin, (req, res) => {
  const { titre, description, prix } = req.body;
  if (!titre || !description || !prix) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires.' });
  }
  const result = db.prepare(
    'INSERT INTO annonces (titre, description, prix, user_id) VALUES (?, ?, ?, ?)'
  ).run(titre, description, Number(prix), req.session.user.id);
  res.status(201).json({ id: result.lastInsertRowid });
});

router.put('/:id', requireLogin, (req, res) => {
  const { titre, description, prix } = req.body;
  if (!titre || !description || !prix) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires.' });
  }
  const annonce = db.prepare('SELECT * FROM annonces WHERE id = ?').get(req.params.id);
  if (!annonce) return res.status(404).json({ error: 'Annonce introuvable.' });

  // Seul l'auteur peut modifier son annonce IDOR 
  if (annonce.user_id !== req.session.user.id) {
    return res.status(403).json({ error: 'Vous ne pouvez modifier que vos propres annonces.' });
  }

  db.prepare('UPDATE annonces SET titre = ?, description = ?, prix = ? WHERE id = ?')
    .run(titre, description, Number(prix), req.params.id);

  res.json({ id: Number(req.params.id) });
});

module.exports = router;
