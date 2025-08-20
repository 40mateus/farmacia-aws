const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const productsRouter = require('./routes/products');
const usersRouter = require('./routes/users');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// API routes
app.use('/api/products', productsRouter);
app.use('/api/users', usersRouter);

// Serve frontend estático
app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
