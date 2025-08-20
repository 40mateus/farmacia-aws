const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/users - lista todos os usuários
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name, email FROM users ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar usuários' });
  }
});

// POST /api/users - cria um usuário
router.post('/', async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'name e email são obrigatórios' });
    }
    const [result] = await db.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
    res.status(201).json({ id: result.insertId, name, email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar usuário' });
  }
});

module.exports = router;
