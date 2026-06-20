const express = require('express');
const auth = require('../middleware/auth');
const photographerGuard = require('../middleware/role');
const { upload, getFileUrl, generateThumbnail } = require('../middleware/upload');
const { photoUpdateRules, validate } = require('../middleware/validate');
const photoService = require('../services/photoService');
const { Album, Photo } = require('../models');

const router = express.Router();

/**
 * @swagger
 * /api/photos/portfolio/{userId}:
 *   get:
 *     summary: Get public photos for a user (paginated)
 *     tags: [Photos]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema: { type: integer }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: List of photos
 */
router.get('/portfolio/:userId', async (req, res) => {
  try {
    const data = await photoService.getPhotosByUser(req.params.userId, req.query);
    res.json(data);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/photos/album/{albumId}:
 *   get:
 *     summary: Get photos in an album (paginated)
 *     tags: [Photos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: albumId
 *         required: true
 *         schema: { type: integer }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: List of photos
 */
router.get('/album/:albumId', auth, async (req, res) => {
  try {
    const data = await photoService.getPhotosByAlbum(req.params.albumId, req.query);
    res.json(data);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/photos/{id}:
 *   get:
 *     summary: Get single photo and increment view count
 *     tags: [Photos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Photo data
 */
router.get('/:id', async (req, res) => {
  try {
    const photo = await photoService.getPhoto(req.params.id);
    res.json(photo);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/photos/album/{albumId}:
 *   post:
 *     summary: Upload photo to album (Photographer only)
 *     tags: [Photos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: albumId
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
router.post('/album/:albumId', auth, photographerGuard, upload.single('photo'), async (req, res) => {
  try {
    const album = await Album.findOne({ where: { id: req.params.albumId, user_id: req.user.userId } });
    if (!album) return res.status(404).json({ error: 'Album not found' });
    if (!req.file) return res.status(400).json({ error: 'No photo provided' });

    const url = getFileUrl(req.file.filename);
    const thumbnail_url = await generateThumbnail(req.file.filename);

    const photo = await Photo.create({
      url, thumbnail_url,
      title: req.body.title || '',
      caption: req.body.caption || '',
      album_id: album.id,
    });
    res.status(201).json(photo);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

// PUT /api/photos/:id  — photographer only
/**
 * @swagger
 * /api/photos/{id}:
 *   put:
 *     summary: Update photo metadata (Photographer only)
 *     tags: [Photos]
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
 *               caption: { type: string }
 *               category_id: { type: integer }
 *     responses:
 *       200:
 *         description: Photo updated
 */
router.put('/:id', auth, photographerGuard, photoUpdateRules, validate, async (req, res) => {
  try {
    const photo = await photoService.updatePhoto(req.params.id, req.user.userId, req.body);
    res.json(photo);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/photos/{id}:
 *   delete:
 *     summary: Delete photo (Photographer only)
 *     tags: [Photos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204:
 *         description: Photo deleted
 */
router.delete('/:id', auth, photographerGuard, async (req, res) => {
  try {
    await photoService.deletePhoto(req.params.id, req.user.userId);
    res.status(204).send();
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

module.exports = router;
