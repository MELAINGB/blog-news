// Validation des données reçues par le serveur

const PRIX_MAX = 1000000;

// Vrai si la valeur est un texte dont la longueur est entre min et max
function texteValide(valeur, min, max) {
  return typeof valeur === 'string' && valeur.length >= min && valeur.length <= max;
}

// Vrai pour 12, "12" ou "12.50" ; faux pour -5, "abc", "1e3", [5], true...
function prixValide(valeur) {
  if (typeof valeur !== 'string' && typeof valeur !== 'number') return false;
  return /^\d+(\.\d{1,2})?$/.test(String(valeur)) && Number(valeur) <= PRIX_MAX;
}

function validerAnnonce(req, res, next) {
  const { titre, description, prix } = req.body || {};
  const titrePropre = typeof titre === 'string' ? titre.trim() : titre;
  const descriptionPropre = typeof description === 'string' ? description.trim() : description;

  if (!texteValide(titrePropre, 3, 100)) {
    return res.status(400).json({ error: 'Le titre doit contenir entre 3 et 100 caractères.' });
  }
  if (!texteValide(descriptionPropre, 1, 2000)) {
    return res.status(400).json({ error: 'La description doit contenir entre 1 et 2000 caractères.' });
  }
  if (!prixValide(prix)) {
    return res.status(400).json({ error: `Le prix doit être un nombre entre 0 et ${PRIX_MAX}, avec 2 décimales maximum.` });
  }

  // La route ne reçoit que des données propres, avec le bon type
  req.body = { titre: titrePropre, description: descriptionPropre, prix: Number(prix) };
  next();
}

function validerInscription(req, res, next) {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || !/^[a-zA-Z0-9_-]{3,30}$/.test(username)) {
    return res.status(400).json({ error: 'L\'identifiant doit contenir entre 3 et 30 caractères : lettres sans accent, chiffres, - ou _.' });
  }
  if (!texteValide(password, 8, 100)) {
    return res.status(400).json({ error: 'Le mot de passe doit contenir entre 8 et 100 caractères.' });
  }
  next();
}

// À la connexion, on vérifie seulement le type, pour ne pas bloquer les anciens comptes
function validerConnexion(req, res, next) {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Identifiant et mot de passe requis.' });
  }
  next();
}

module.exports = { validerAnnonce, validerInscription, validerConnexion };
