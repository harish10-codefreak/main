const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const config = require('../config');

async function register({ email, password, fullName, role }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw Object.assign(new Error('Email already registered'), { status: 400 });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashed, fullName, role: role || 'user' });
  const { password: _, ...safe } = user.toJSON();
  return safe;
}

async function login({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const access_token = jwt.sign({ userId: user.id, role: user.role }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
  const { password: _, ...safe } = user.toJSON();
  return { access_token, token_type: 'Bearer', user: safe };
}

async function getProfile(userId) {
  const user = await User.findByPk(userId);
  if (!user) throw Object.assign(new Error('User not found'), { status: 404 });
  const { password: _, ...safe } = user.toJSON();
  return safe;
}

async function updateProfile(userId, { fullName, password }) {
  const user = await User.findByPk(userId);
  if (!user) throw Object.assign(new Error('User not found'), { status: 404 });

  if (fullName) user.fullName = fullName;
  if (password) user.password = await bcrypt.hash(password, 10);
  await user.save();

  const { password: _, ...safe } = user.toJSON();
  return safe;
}

module.exports = { register, login, getProfile, updateProfile };
