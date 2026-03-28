const db = require('../config/database');
const { generateSlug, paginate } = require('../utils/helpers');

// ===============================
// CREATE POST (WITH TAGS)
// ===============================
exports.createPost = async (req, res) => {
  const { title, content, category_id, tags } = req.body;

  try {
    const slug = generateSlug(title);

    // 1. Insert post
    const postResult = await db.query(
      `INSERT INTO posts (title, slug, content, author_id, category_id, status)
       VALUES ($1, $2, $3, $4, $5, 'draft')
       RETURNING *`,
      [title, slug, content, req.user.id, category_id]
    );

    const post = postResult.rows[0];

    // 2. Insert tags into post_tags table
    if (tags && tags.length > 0) {
      for (let tagId of tags) {
        await db.query(
          `INSERT INTO post_tags (post_id, tag_id)
           VALUES ($1, $2)`,
          [post.post_id, tagId]
        );
      }
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// GET ALL POSTS (WITH CATEGORY + TAGS)
// ===============================
/*exports.getPosts = async (req, res) => {
  const { limit, offset } = paginate(req.query.page, req.query.limit);

  try {
    const result = await db.query(`
      SELECT 
        p.*,
        c.name AS category,
        ARRAY_AGG(t.name) FILTER (WHERE t.name IS NOT NULL) AS tags
      FROM posts p
      LEFT JOIN categories c ON p.category_id = c.category_id
      LEFT JOIN post_tags pt ON p.post_id = pt.post_id
      LEFT JOIN tags t ON pt.tag_id = t.tag_id
      GROUP BY p.post_id, c.name
      ORDER BY p.created_at DESC
      LIMIT $1 OFFSET $2
    `, [limit, offset]);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}; */

exports.getPosts = async (req, res) => {
  const { page, limit, offset } = paginate(req.query.page, req.query.limit);

  const { search, category, status } = req.query;

  let query = `
    SELECT 
      p.*,
      c.name AS category,
      ARRAY_AGG(t.name) FILTER (WHERE t.name IS NOT NULL) AS tags
    FROM posts p
    LEFT JOIN categories c ON p.category_id = c.category_id
    LEFT JOIN post_tags pt ON p.post_id = pt.post_id
    LEFT JOIN tags t ON pt.tag_id = t.tag_id
  `;

  let conditions = [];
  let values = [];
  let index = 1;

  // SEARCH
  if (search) {
    conditions.push(`(p.title ILIKE $${index} OR p.content ILIKE $${index})`);
    values.push(`%${search}%`);
    index++;
  }

  // FILTER BY CATEGORY
  if (category) {
    conditions.push(`p.category_id = $${index}`);
    values.push(category);
    index++;
  }

  // FILTER BY STATUS
  if (status) {
    conditions.push(`p.status = $${index}`);
    values.push(status);
    index++;
  }

  if (conditions.length > 0) {
    query += ` WHERE ` + conditions.join(' AND ');
  }

  query += `
    GROUP BY p.post_id, c.name
    ORDER BY p.created_at DESC
    LIMIT $${index} OFFSET $${index + 1}
  `;

  values.push(limit, offset);

  try {
    const result = await db.query(query, values);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// GET SINGLE POST
// ===============================
exports.getPost = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM posts WHERE post_id = $1`,
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// UPDATE POST
// ===============================
exports.updatePost = async (req, res) => {
  const { title, content } = req.body;

  try {
    const result = await db.query(
      `UPDATE posts 
       SET title=$1, content=$2 
       WHERE post_id=$3 
       RETURNING *`,
      [title, content, req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// DELETE POST
// ===============================
exports.deletePost = async (req, res) => {
  try {
    await db.query(`DELETE FROM posts WHERE post_id=$1`, [req.params.id]);

    res.json({ message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};