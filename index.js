const express = require('express');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./back/routes/auth');
const annoncesRoutes = require('./back/routes/annonces');
const adminRoutes = require('./back/routes/admin');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(session({
  secret: 'petites-annonces',
  resave: false,
  saveUninitialized: false,
}));

// ---------- BACK : API JSON ----------
app.use('/api', authRoutes);              // /api/register, /api/login, /api/logout, /api/me
app.use('/api/annonces', annoncesRoutes); // /api/annonces, /api/annonces/:id
app.use('/api/admin', adminRoutes);       // /api/admin/users

// ---------- FRONT : pages HTML ----------
const FRONT = path.join(__dirname, 'front');
app.use(express.static(FRONT)); // style.css, js/...

const pages = {
  '/annonces': 'annonces.html',
  '/annonces/new': 'new.html',
  '/annonces/:id': 'annonce.html',
  '/login': 'login.html',
  '/register': 'register.html',
  '/admin': 'admin.html',
};
for (const [url, fichier] of Object.entries(pages)) {
  app.get(url, (req, res) => res.sendFile(path.join(FRONT, fichier)));
}
app.get('/', (req, res) => res.redirect('/annonces'));

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
