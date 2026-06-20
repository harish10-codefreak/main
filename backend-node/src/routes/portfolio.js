const express = require('express');
const { Op } = require('sequelize');
const { Album, Photo } = require('../models');
const auth = require('../middleware/auth');
const { upload, getFileUrl } = require('../middleware/upload');

const router = express.Router();

// ─── GET /api/portfolio/albums ────────────────────────────────────────────────
router.get('/albums', auth, async (req, res) => {
  try {
    const albums = await Album.findAll({
      where: { user_id: req.user.userId },
      include: [{ model: Photo }],
      order: [['created_at', 'DESC']],
    });
    return res.json(albums);
  } catch (err) {
    console.error('get albums error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── POST /api/portfolio/albums ───────────────────────────────────────────────
router.post('/albums', auth, async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });

    const album = await Album.create({
      title,
      description: description || '',
      user_id: req.user.userId,
    });
    return res.status(201).json(album);
  } catch (err) {
    console.error('create album error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── GET /api/portfolio/albums/:id ───────────────────────────────────────────
router.get('/albums/:id', auth, async (req, res) => {
  try {
    const album = await Album.findOne({
      where: { id: req.params.id, user_id: req.user.userId },
      include: [{ model: Photo }],
    });
    if (!album) return res.status(404).json({ error: 'Album not found' });
    return res.json(album);
  } catch (err) {
    console.error('get album error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── PUT /api/portfolio/albums/:id ───────────────────────────────────────────
router.put('/albums/:id', auth, async (req, res) => {
  try {
    const album = await Album.findOne({
      where: { id: req.params.id, user_id: req.user.userId },
    });
    if (!album) return res.status(404).json({ error: 'Album not found' });

    const { title, description } = req.body;
    if (title !== undefined) album.title = title;
    if (description !== undefined) album.description = description;
    await album.save();

    return res.json(album);
  } catch (err) {
    console.error('update album error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── DELETE /api/portfolio/albums/:id ────────────────────────────────────────
router.delete('/albums/:id', auth, async (req, res) => {
  try {
    const album = await Album.findOne({
      where: { id: req.params.id, user_id: req.user.userId },
    });
    if (!album) return res.status(404).json({ error: 'Album not found' });

    await album.destroy(); // cascades to photos
    return res.status(204).send();
  } catch (err) {
    console.error('delete album error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── POST /api/portfolio/albums/:id/photos ────────────────────────────────────
router.post('/albums/:id/photos', auth, upload.single('photo'), async (req, res) => {
  try {
    // Ensure album belongs to the authenticated user
    const album = await Album.findOne({
      where: { id: req.params.id, user_id: req.user.userId },
    });
    if (!album) return res.status(404).json({ error: 'Album not found' });

    if (!req.file) return res.status(400).json({ error: 'No photo provided' });

    const url = getFileUrl(req.file);
    const photo = await Photo.create({
      url,
      title: req.body.title || '',
      caption: req.body.caption || '',
      album_id: album.id,
    });

    return res.status(201).json(photo);
  } catch (err) {
    console.error('upload photo error:', err);
    return res.status(500).json({ error: 'Failed to upload photo' });
  }
});

// ─── DELETE /api/portfolio/photos/:photoId ────────────────────────────────────
router.delete('/photos/:photoId', auth, async (req, res) => {
  try {
    // Verify photo belongs to the authenticated user (via album ownership)
    const photo = await Photo.findOne({
      where: { id: req.params.photoId },
      include: [{ model: Album, where: { user_id: req.user.userId } }],
    });
    if (!photo) return res.status(404).json({ error: 'Photo not found' });

    await photo.destroy();
    return res.status(204).send();
  } catch (err) {
    console.error('delete photo error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
