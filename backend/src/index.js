import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './database.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3333;

app.use(cors());
app.use(express.json());

// Rota para mostrar os produtos (GET)
app.get('/products', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM produtos_Guilherme ORDER BY created_at DESC');
        res.json(rows);
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        res.status(500).json({ error: 'Erro ao buscar produtos' });
    }
});

// Rota para cadastrar produtos (POST)
app.post('/products', async (req, res) => {
    const { name, price, size, color } = req.body;

    if (!name || !price) {
        return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
    }

    try {
        const query = 'INSERT INTO produtos_Guilherme (name, price, size, color) VALUES (?, ?, ?, ?)';
        const [result] = await pool.query(query, [name, price, size, color]);
        res.status(201).json({ id: result.insertId, name, price, size, color });
    } catch (error) {
        console.error('Erro ao cadastrar produto:', error);
        res.status(500).json({ error: 'Erro ao cadastrar produto' });
    }
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
