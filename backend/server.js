const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || '34.172.113.167',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'mypassword',
  database: process.env.DB_NAME || 'notes_123230074',
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Notes API is running' });
});

// Get all notes
app.get('/api/notes', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM notes ORDER BY tanggal_dibuat DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get one note
app.get('/api/notes/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM notes WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Catatan tidak ditemukan.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Create note
app.post('/api/notes', async (req, res) => {
  const { judul, isi } = req.body;
  if (!judul || !isi) return res.status(400).json({ success: false, message: 'Judul dan isi wajib diisi.' });
  try {
    await pool.query('INSERT INTO notes (judul, isi) VALUES (?, ?)', [judul, isi]);
    res.status(201).json({ success: true, message: 'Catatan berhasil ditambahkan.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update note
app.put('/api/notes/:id', async (req, res) => {
  const { judul, isi } = req.body;
  if (!judul || !isi) return res.status(400).json({ success: false, message: 'Judul dan isi wajib diisi.' });
  try {
    const [result] = await pool.query('UPDATE notes SET judul = ?, isi = ? WHERE id = ?', [judul, isi, req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Catatan tidak ditemukan.' });
    res.json({ success: true, message: 'Catatan berhasil diperbarui.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Delete note
app.delete('/api/notes/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM notes WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Catatan tidak ditemukan.' });
    res.json({ success: true, message: 'Catatan berhasil dihapus.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));