const express = require('express');
const auth = require('../middleware/auth');
const photographerGuard = require('../middleware/role');
const { upload, getFileUrl, generateThumbnail } = require('../middleware/upload');
const { albumRules, validate } = require('../middleware/validate');
const albumService = require('../services/albumService');
const { Photo } = require('../models');

const router = express.Router();

/**
 * @swagger
 * /api/albums:
 *   get:
 *     summary: Get my albums (paginated)
 *     tags: [Albums]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: List of albums
 */
router.get('/', auth, async (req, res) => {
  try { res.json(await albumService.getAlbums(req.user.userId, req.query)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/albums:
 *   post:
 *     summary: Create a new album
 *     tags: [Albums]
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
 *     responses:
 *       201:
 *         description: Album created
 *       403:
 *         description: Photographer role required
 */
router.post('/', auth, photographerGuard, albumRules, validate, async (req, res) => {
  try { res.status(201).json(await albumService.createAlbum(req.user.userId, req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/albums/{id}:
 *   get:
 *     summary: Get album by ID
 *     tags: [Albums]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Album data
 */
router.get('/:id', auth, async (req, res) => {
  try { res.json(await albumService.getAlbum(req.params.id, req.user.userId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/albums/{id}:
 *   put:
 *     summary: Update album
 *     tags: [Albums]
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
 *     responses:
 *       200:
 *         description: Album updated
 */
router.put('/:id', auth, photographerGuard, albumRules, validate, async (req, res) => {
  try { res.json(await albumService.updateAlbum(req.params.id, req.user.userId, req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/albums/{id}:
 *   delete:
 *     summary: Delete album
 *     tags: [Albums]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204:
 *         description: Album deleted
 */
router.delete('/:id', auth, photographerGuard, async (req, res) => {
  try { await albumService.deleteAlbum(req.params.id, req.user.userId); res.status(204).send(); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/albums/{id}/photos:
 *   post:
 *     summary: Upload photo to album
 *     tags: [Albums]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               photo: { type: string, format: binary }
 *               title: { type: string }
 *               caption: { type: string }
 *     responses:
 *       201:
 *         description: Photo uploaded
 */
router.post('/:id/photos', auth, photographerGuard, upload.single('photo'), async (req, res) => {
  try {
    const album = await albumService.getAlbum(req.params.id, req.user.userId);
    if (!req.file) return res.status(400).json({ error: 'No photo provided' });

    const url = getFileUrl(req.file.filename);
    const thumbnail_url = await generateThumbnail(req.file.filename);

    const photo = await Photo.create({
      url, thumbnail_url,
      title:   req.body.title   || '',
      caption: req.body.caption || '',
      album_id: album.id,
    });
    res.status(201).json(photo);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

module.exports = router;
