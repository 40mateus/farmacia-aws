const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/products - lista todos os produtos
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name, price, image_url FROM products ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar produtos' });
  }
});

// POST /api/products - cria um produto
router.post('/', async (req, res) => {
  try {
    const { name, price, image_url } = req.body;
    if (!name || price == null) {
      return res.status(400).json({ error: 'name e price são obrigatórios' });
    }
    const [result] = await db.query('INSERT INTO products (name, price, image_url) VALUES (?, ?, ?)', [name, price, image_url || null]);
    res.status(201).json({ id: result.insertId, name, price, image_url: image_url || null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar produto' });
  }
});

module.exports = router;
