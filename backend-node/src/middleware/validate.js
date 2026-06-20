const { body, param, query, validationResult } = require('express-validator');

// Returns 422 with all validation errors if any exist
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

// ─── Auth schemas ─────────────────────────────────────────────────────────────
const registerRules = [
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('fullName').trim().notEmpty().withMessage('fullName is required'),
];

const loginRules = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// ─── Album schemas ────────────────────────────────────────────────────────────
const albumRules = [
  body('title').trim().notEmpty().withMessage('Album title is required'),
];

// ─── Photo schemas ────────────────────────────────────────────────────────────
const photoUpdateRules = [
  body('title').optional().trim(),
  body('caption').optional().trim(),
  body('category_id').optional().isInt({ min: 1 }),
];

// ─── Category schemas ─────────────────────────────────────────────────────────
const categoryRules = [
  body('name').trim().notEmpty().withMessage('Category name is required'),
];

// ─── Portfolio schemas ────────────────────────────────────────────────────────
const portfolioRules = [
  body('title').trim().notEmpty().withMessage('Portfolio title is required'),
];

// ─── Comment schemas ──────────────────────────────────────────────────────────
const commentRules = [
  body('text').trim().notEmpty().withMessage('Comment text is required'),
];

module.exports = {
  validate,
  registerRules, loginRules,
  albumRules, photoUpdateRules,
  categoryRules, portfolioRules,
  commentRules,
};
