const express = require('express');
const { Pool } = require('@neondatabase/serverless');
const path = require('path');

const app = express();
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Middleware
app.use(express.json());
app.use(express.static('public'));

// API Routes
app.get('/api/scores', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT player_name, score, date FROM scores ORDER BY score DESC LIMIT 10'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/scores', async (req, res) => {
  const { player_name, score } = req.body;
  const date = new Date().toISOString();
  
  try {
    const result = await pool.query(
      'INSERT INTO scores (player_name, score, date) VALUES ($1, $2, $3) RETURNING *',
      [player_name || 'Player', score, date]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 3000);