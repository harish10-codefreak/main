const express = require('express');
const auth = require('../middleware/auth');
const likeService = require('../services/likeService');

const router = express.Router();

/**
 * @swagger
 * /api/likes/photos/{photoId}:
 *   get:
 *     summary: Get like count for a photo
 *     tags: [Likes]
 *     parameters:
 *       - in: path
 *         name: photoId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Like count
 */
router.get('/photos/:photoId', async (req, res) => {
  try { res.json(await likeService.getLikeCount(req.params.photoId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/likes/photos/{photoId}:
 *   post:
 *     summary: Like a photo
 *     tags: [Likes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: photoId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       201:
 *         description: Photo liked
 */
router.post('/photos/:photoId', auth, async (req, res) => {
  try { res.status(201).json(await likeService.likePhoto(req.user.userId, req.params.photoId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/likes/photos/{photoId}:
 *   delete:
 *     summary: Unlike a photo
 *     tags: [Likes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: photoId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Photo unliked
 */
router.delete('/photos/:photoId', auth, async (req, res) => {
  try { res.json(await likeService.unlikePhoto(req.user.userId, req.params.photoId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

module.exports = router;
