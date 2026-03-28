const db = require('../config/database');

// ===============================
// CREATE COMMENT (OR REPLY)
// ===============================
exports.createComment = async (req, res) => {
  const { post_id, content, parent_id } = req.body;

  try {
    const result = await db.query(
      `INSERT INTO comments (post_id, user_id, parent_id, content, status)
       VALUES ($1, $2, $3, $4, 'pending')
       RETURNING *`,
      [post_id, req.user.id, parent_id || null, content]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// GET COMMENTS FOR A POST
// ===============================
exports.getCommentsByPost = async (req, res) => {
  const { postId } = req.params;

  try {
    const result = await db.query(`
      SELECT 
        c.*,
        u.username
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.user_id
      WHERE c.post_id = $1 AND c.status = 'approved'
      ORDER BY c.created_at ASC
    `, [postId]);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// APPROVE COMMENT (ADMIN/EDITOR)
// ===============================
exports.approveComment = async (req, res) => {
  try {
    const result = await db.query(
      `UPDATE comments 
       SET status = 'approved' 
       WHERE comment_id = $1 
       RETURNING *`,
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// DELETE COMMENT
// ===============================
exports.deleteComment = async (req, res) => {
  try {
    await db.query(
      `DELETE FROM comments WHERE comment_id = $1`,
      [req.params.id]
    );

    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};