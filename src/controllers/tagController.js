const db = require('../config/database');
const { generateSlug } = require('../utils/helpers');

// CREATE TAG
exports.createTag = async (req, res) => {
  const { name } = req.body;

  try {
    const slug = generateSlug(name);

    const result = await db.query(
      `INSERT INTO tags (name, slug)
       VALUES ($1, $2) RETURNING *`,
      [name, slug]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL TAGS
exports.getTags = async (req, res) => {
  try {
    const result = await db.query(`SELECT * FROM tags`);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE TAG
exports.deleteTag = async (req, res) => {
  try {
    await db.query(`DELETE FROM tags WHERE tag_id=$1`, [req.params.id]);
    res.json({ message: 'Tag deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};