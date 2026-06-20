const express = require('express');
const auth = require('../middleware/auth');
const photographerGuard = require('../middleware/role');
const { portfolioRules, validate } = require('../middleware/validate');
const portfolioService = require('../services/portfolioService');

const router = express.Router();

/**
 * @swagger
 * /api/portfolio/{userId}:
 *   get:
 *     summary: Get public portfolio for a user
 *     tags: [Portfolio]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Portfolio data with albums and photos
 */
router.get('/:userId', async (req, res) => {
  try { res.json(await portfolioService.getPublicPortfolio(req.params.userId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/portfolio:
 *   post:
 *     summary: Create my portfolio (Photographer only)
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               cover_photo: { type: string }
 *     responses:
 *       201:
 *         description: Portfolio created
 */
router.post('/', auth, photographerGuard, portfolioRules, validate, async (req, res) => {
  try { res.status(201).json(await portfolioService.createPortfolio(req.user.userId, req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/portfolio/{id}:
 *   put:
 *     summary: Update portfolio (Photographer only)
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               cover_photo: { type: string }
 *     responses:
 *       200:
 *         description: Portfolio updated
 */
router.put('/:id', auth, photographerGuard, portfolioRules, validate, async (req, res) => {
  try { res.json(await portfolioService.updatePortfolio(req.params.id, req.user.userId, req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/portfolio/{id}:
 *   delete:
 *     summary: Delete portfolio (Photographer only)
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204:
 *         description: Portfolio deleted
 */
router.delete('/:id', auth, photographerGuard, async (req, res) => {
  try { await portfolioService.deletePortfolio(req.params.id, req.user.userId); res.status(204).send(); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

module.exports = router;
