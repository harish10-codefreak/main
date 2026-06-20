const express = require('express');
const authService = require('../services/authService');
const auth = require('../middleware/auth');
const { registerRules, loginRules, validate } = require('../middleware/validate');

const router = express.Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, fullName]
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *               fullName: { type: string }
 *               role: { type: string, enum: [user, photographer] }
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Email already registered
 */
router.post('/register', registerRules, validate, async (req, res) => {
  try { res.status(201).json(await authService.register(req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login and get JWT token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', loginRules, validate, async (req, res) => {
  try { res.json(await authService.login(req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     summary: Get current user profile
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile data
 *       401:
 *         description: Unauthorized
 */
router.get('/profile', auth, async (req, res) => {
  try { res.json(await authService.getProfile(req.user.userId)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

/**
 * @swagger
 * /api/auth/profile:
 *   put:
 *     summary: Update user profile
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Profile updated successfully
 */
router.put('/profile', auth, async (req, res) => {
  try { res.json(await authService.updateProfile(req.user.userId, req.body)); }
  catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

module.exports = router;
