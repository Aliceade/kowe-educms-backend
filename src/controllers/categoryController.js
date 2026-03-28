const db = require('../config/database');
const { generateSlug } = require('../utils/helpers');

// CREATE CATEGORY
exports.createCategory = async (req, res) => {
  const { name, description } = req.body;

  try {
    const slug = generateSlug(name);

    const result = await db.query(
      `INSERT INTO categories (name, slug, description)
       VALUES ($1, $2, $3) RETURNING *`,
      [name, slug, description]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL CATEGORIES
exports.getCategories = async (req, res) => {
  try {
    const result = await db.query(`SELECT * FROM categories ORDER BY display_order ASC`);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE CATEGORY
exports.updateCategory = async (req, res) => {
  const { name, description } = req.body;

  try {
    const result = await db.query(
      `UPDATE categories SET name=$1, description=$2 WHERE category_id=$3 RETURNING *`,
      [name, description, req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE CATEGORY
exports.deleteCategory = async (req, res) => {
  try {
    await db.query(`DELETE FROM categories WHERE category_id=$1`, [req.params.id]);
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};