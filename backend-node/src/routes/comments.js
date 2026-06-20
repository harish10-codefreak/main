const express = require('express');
const auth = require('../middleware/auth');
const { commentRules, validate } = require('../middleware/validate');
const commentService = require('../services/commentService');

const router = express.Router();

/**
 * @swagger
 * /api/comments/photos/{photoId}:
 *   get:
 *     summary: Get comments for a photo
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: photoId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: List of comments
 */
router.get('/photos/:photoId', async (req, res) => {
  try { res.json(await commentService.getComments(req.params.photoId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/comments/photos/{photoId}:
 *   post:
 *     summary: Add a comment to a photo
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: photoId
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [text]
 *             properties:
 *               text: { type: string }
 *     responses:
 *       201:
 *         description: Comment added
 */
router.post('/photos/:photoId', auth, commentRules, validate, async (req, res) => {
  try {
    const comment = await commentService.addComment(req.user.userId, req.params.photoId, req.body.text);
    res.status(201).json(comment);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/comments/{id}:
 *   delete:
 *     summary: Delete own comment
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204:
 *         description: Comment deleted
 */
router.delete('/:id', auth, async (req, res) => {
  try { await commentService.deleteComment(req.params.id, req.user.userId); res.status(204).send(); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

module.exports = router;
