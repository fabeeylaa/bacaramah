import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const TOKEN_RE = /^[A-Za-z0-9_-]{10,64}$/;
const NOT_FOUND = { message: 'Tautan tidak ditemukan atau sudah dicabut' };

// halaman baca publik lewat tautan: tidak perlu login
router.get('/:token', async (req, res) => {
  const { token } = req.params;

  if (!TOKEN_RE.test(token)) {
    return res.status(404).json(NOT_FOUND);
  }

  try {
    const result = await pool.query(
      `SELECT d.title, d.content, d.source, d.created_at, u.name AS author_name
       FROM shared_links s
       JOIN documents d ON d.id = s.document_id
       JOIN users u ON u.id = d.user_id
       WHERE s.token = $1 AND s.revoked_at IS NULL`,
      [token]
    );
    if (!result.rows[0]) return res.status(404).json(NOT_FOUND);
    res.json({ document: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan di server' });
  }
});

// simpan bacaan dari tautan ke daftar user yang login (Bacaan Saya)
router.post('/:token/save', requireAuth, async (req, res) => {
  const { token } = req.params;

  if (!TOKEN_RE.test(token)) {
    return res.status(404).json(NOT_FOUND);
  }

  try {
    const found = await pool.query(
      `SELECT d.id, d.title, d.user_id
       FROM shared_links s
       JOIN documents d ON d.id = s.document_id
       WHERE s.token = $1 AND s.revoked_at IS NULL`,
      [token]
    );
    const doc = found.rows[0];
    if (!doc) return res.status(404).json(NOT_FOUND);

    if (doc.user_id === req.user.id) {
      return res
        .status(400)
        .json({ message: 'Ini bacaan buatanmu sendiri, sudah ada di daftar' });
    }

    const saved = await pool.query(
      `INSERT INTO saved_documents (user_id, document_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING
       RETURNING document_id`,
      [req.user.id, doc.id]
    );

    res.status(saved.rows[0] ? 201 : 200).json({
      document: { id: doc.id, title: doc.title },
      already: !saved.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan di server' });
  }
});

export default router;