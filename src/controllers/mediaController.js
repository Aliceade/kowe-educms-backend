const db = require('../config/database');

// UPLOAD FILE
exports.uploadFile = async (req, res) => {
  try {
    const file = req.file;

    const result = await db.query(
      `INSERT INTO media 
       (filename, original_name, file_path, file_type, file_size, mime_type, uploaded_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        file.filename,
        file.originalname,
        file.path,
        file.mimetype.split('/')[0],
        file.size,
        file.mimetype,
        req.user.id
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET MEDIA FILES
exports.getMedia = async (req, res) => {
  try {
    const result = await db.query(`SELECT * FROM media ORDER BY created_at DESC`);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};