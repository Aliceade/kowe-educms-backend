const slugify = require('slugify');

// Generate slug
const generateSlug = (text) => {
  return slugify(text, {
    lower: true,
    strict: true
  });
};

// Pagination helper
const paginate = (page = 1, limit = 10) => {
  page = parseInt(page) || 1;
  limit = parseInt(limit) || 10;

  const offset = (page - 1) * limit;

  return { page, limit, offset };
};

module.exports = {
  generateSlug,
  paginate
};