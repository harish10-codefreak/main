const express = require('express');
const auth = require('../middleware/auth');
const photographerGuard = require('../middleware/role');
const { categoryRules, validate } = require('../middleware/validate');
const categoryService = require('../services/categoryService');

const router = express.Router();

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get my categories
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of categories
 */
router.get('/', auth, async (req, res) => {
  try { res.json(await categoryService.getCategories(req.user.userId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/categories/{id}:
 *   get:
 *     summary: Get category by ID
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Category data
 */
router.get('/:id', auth, async (req, res) => {
  try { res.json(await categoryService.getCategory(req.params.id, req.user.userId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/categories:
 *   post:
 *     summary: Create a new category (Photographer only)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string }
 *               description: { type: string }
 *     responses:
 *       201:
 *         description: Category created
 */
router.post('/', auth, photographerGuard, categoryRules, validate, async (req, res) => {
  try { res.status(201).json(await categoryService.createCategory(req.user.userId, req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/categories/{id}:
 *   put:
 *     summary: Update category (Photographer only)
 *     tags: [Categories]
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
 *               name: { type: string }
 *               description: { type: string }
 *     responses:
 *       200:
 *         description: Category updated
 */
router.put('/:id', auth, photographerGuard, categoryRules, validate, async (req, res) => {
  try { res.json(await categoryService.updateCategory(req.params.id, req.user.userId, req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/categories/{id}:
 *   delete:
 *     summary: Delete category (Photographer only)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204:
 *         description: Category deleted
 */
router.delete('/:id', auth, photographerGuard, async (req, res) => {
  try { await categoryService.deleteCategory(req.params.id, req.user.userId); res.status(204).send(); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/categories/{id}/photos:
 *   post:
 *     summary: Assign photo to category (Photographer only)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [photoId]
 *             properties:
 *               photoId: { type: integer }
 *     responses:
 *       200:
 *         description: Photo assigned
 */
router.post('/:id/photos', auth, photographerGuard, async (req, res) => {
  try {
    const photo = await categoryService.assignPhotoToCategory(req.params.id, req.body.photoId, req.user.userId);
    res.json(photo);
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/categories/{id}/photos/{photoId}:
 *   delete:
 *     summary: Remove photo from category (Photographer only)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *       - in: path
 *         name: photoId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204:
 *         description: Photo removed from category
 */
router.delete('/:id/photos/:photoId', auth, photographerGuard, async (req, res) => {
  try {
    await categoryService.removePhotoFromCategory(req.params.id, req.params.photoId, req.user.userId);
    res.status(204).send();
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

module.exports = router;
