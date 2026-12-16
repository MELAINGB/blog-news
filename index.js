const express = require('express');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./back/routes/auth');
const annoncesRoutes = require('./back/routes/annonces');
const adminRoutes = require('./back/routes/admin');
const helmet = require("helmet");

const app = express();
const PORT = 3000;

app.use(helmet());
app.use(express.json());
app.use(session({
  secret: 'petites-annonces',
  resave: false,
  saveUninitialized: false,
}));

//appel api
app.use('/api', authRoutes);              
app.use('/api/annonces', annoncesRoutes); 
app.use('/api/admin', adminRoutes);       

//front
const FRONT = path.join(__dirname, 'front');
app.use(express.static(FRONT)); 

const pages = {
  '/annonces': 'annonces.html',
  '/annonces/new': 'new.html',
  '/annonces/:id': 'annonce.html',
  '/annonces/:id/edit': 'edit.html',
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
