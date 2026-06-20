const express = require('express');
const { searchPhotos } = require('../services/photoService');

const router = express.Router();

/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Search photos with filters
 *     tags: [Search]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema: { type: string }
 *         description: Search by title
 *       - in: query
 *         name: category_id
 *         schema: { type: integer }
 *       - in: query
 *         name: photographer_id
 *         schema: { type: integer }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/', async (req, res) => {
  try {
    const results = await searchPhotos(req.query);
    res.json(results);
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message });
  }
});

module.exports = router;
