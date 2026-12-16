// Contrôles d'accès de l'API (réponses en JSON)

function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Vous devez être connecté.' });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    return res.status(403).json({ error: 'Accès réservé à l\'administrateur.' });
  }
  next();
}

module.exports = { requireLogin, requireAdmin };
