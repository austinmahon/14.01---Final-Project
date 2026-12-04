const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.render('index'));
router.get('/menu', (req, res) => res.render('menu'));
router.get('/about', (req, res) => res.render('about'));
router.get('/comments', (req, res) => res.render('comments'));

router.post('/api/comments', (req, res) => {
  let { author, content } = req.body;
  author = (author || '').trim();
  content = (content || '').trim();

  if (!author || !content) {
    return res.status(400).json({ error: 'Name and comment cannot be blank.' });
  }
  if (author.length > 50 || content.length > 500) {
    return res.status(400).json({ error: 'Input exceeds character limits.' });
  }

  const sanitize = str => str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const cleanAuthor = sanitize(author);
  const cleanContent = sanitize(content);

  req.db.query(
    'INSERT INTO comments (author, content) VALUES (?, ?)',
    [cleanAuthor, cleanContent],
    (err, result) => {
      if (err) return res.status(500).json({ error: 'Database error occurred.' });
      res.status(201).json({ id: result.insertId, author: cleanAuthor, content: cleanContent });
    }
  );
});

function formatTimestamp(dateString) {
  const diff = Math.floor((new Date() - new Date(dateString)) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

router.get('/api/comments', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  req.db.query('SELECT COUNT(*) as total FROM comments', [], (err, countRows) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    const total = countRows[0].total;

    req.db.query(
      'SELECT * FROM comments ORDER BY id DESC LIMIT ? OFFSET ?',
      [limit, offset],
      (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error.' });
        const formattedRows = rows.map(r => ({ ...r, formattedDate: formatTimestamp(r.created_at) }));
        res.json({ comments: formattedRows, totalPages: Math.ceil(total / limit), currentPage: page });
      }
    );
  });
});

module.exports = router;