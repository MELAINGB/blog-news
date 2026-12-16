// 4. Page admin : GET /api/admin/users

const express = require('express');
const db = require('../../config/db');
const { requireAdmin } = require('../middlewares/auth');

const router = express.Router();

router.get('/users', requireAdmin, (req, res) => {
  const users = db.prepare('SELECT id, username, password, role FROM users').all();
  res.json(users);
});

module.exports = router;
