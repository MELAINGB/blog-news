const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./config/db');

const app = express();
const PORT = 3000;

// Moteur de vues EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Lire les données des formulaires (POST)
app.use(express.urlencoded({ extended: true }));

// Sessions (secret en dur : volontaire, non sécurisé)
app.use(session({
  secret: 'dev-secret',
  resave: false,
  saveUninitialized: false,
}));

// Rend l'utilisateur connecté dispo dans toutes les vues via `user`
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Fonction 1 : inscription / connexion / déconnexion
app.use('/', require('./routes/auth'));

// Page d'accueil
app.get('/', (req, res) => {
  res.render('index');
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
