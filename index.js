const express = require('express');
const db = require('./config/db');

const app = express();
const PORT = 3000;

// Page d'accueil provisoire
app.get('/', (req, res) => {
  const { total } = db.prepare('SELECT COUNT(*) AS total FROM users').get();
  res.send(`Le site fonctionne ! Nombre de comptes : ${total}`);
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});