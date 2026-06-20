const { Portfolio, User, Album, Photo } = require('../models');

async function getPublicPortfolio(userId) {
  const portfolio = await Portfolio.findOne({
    where: { user_id: userId },
    include: [{ model: User, attributes: ['id', 'fullName', 'role'] }],
  });
  if (!portfolio) throw Object.assign(new Error('Portfolio not found'), { status: 404 });

  const albums = await Album.findAll({
    where: { user_id: userId },
    include: [{ model: Photo }],
    order: [['created_at', 'DESC']],
  });

  return { ...portfolio.toJSON(), albums };
}

async function createPortfolio(userId, { title, description, cover_photo }) {
  const existing = await Portfolio.findOne({ where: { user_id: userId } });
  if (existing) throw Object.assign(new Error('Portfolio already exists'), { status: 400 });
  return Portfolio.create({ title, description: description || '', cover_photo: cover_photo || '', user_id: userId });
}

async function updatePortfolio(id, userId, data) {
  const p = await Portfolio.findOne({ where: { id, user_id: userId } });
  if (!p) throw Object.assign(new Error('Portfolio not found'), { status: 404 });
  if (data.title !== undefined)       p.title = data.title;
  if (data.description !== undefined) p.description = data.description;
  if (data.cover_photo !== undefined) p.cover_photo = data.cover_photo;
  await p.save();
  return p;
}

async function deletePortfolio(id, userId) {
  const p = await Portfolio.findOne({ where: { id, user_id: userId } });
  if (!p) throw Object.assign(new Error('Portfolio not found'), { status: 404 });
  await p.destroy();
}

module.exports = { getPublicPortfolio, createPortfolio, updatePortfolio, deletePortfolio };
