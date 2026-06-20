const { Photo, Album, Category, User, Like } = require('../models');
const { Op } = require('sequelize');

function paginate(query) {
  const page  = Math.max(parseInt(query.page  || 1), 1);
  const limit = Math.min(parseInt(query.limit || 20), 100);
  return { limit, offset: (page - 1) * limit, page };
}

async function getPhotosByUser(userId, query) {
  const { limit, offset, page } = paginate(query);
  const { count, rows } = await Photo.findAndCountAll({
    include: [{ model: Album, where: { user_id: userId }, attributes: ['id', 'title'] }],
    order: [['created_at', 'DESC']],
    limit, offset,
  });
  return { total: count, page, limit, photos: rows };
}

async function getPhotosByAlbum(albumId, query) {
  const { limit, offset, page } = paginate(query);
  const { count, rows } = await Photo.findAndCountAll({
    where: { album_id: albumId },
    include: [{ model: Category, attributes: ['id', 'name'] }],
    order: [['created_at', 'DESC']],
    limit, offset,
  });
  return { total: count, page, limit, photos: rows };
}

async function getPhoto(photoId) {
  const photo = await Photo.findByPk(photoId, {
    include: [
      { model: Category, attributes: ['id', 'name'] },
      { model: Album, attributes: ['id', 'title', 'user_id'] },
    ],
  });
  if (!photo) throw Object.assign(new Error('Photo not found'), { status: 404 });
  // increment view count
  await photo.increment('view_count');
  return photo.reload();
}

async function updatePhoto(photoId, userId, data) {
  const photo = await Photo.findOne({
    where: { id: photoId },
    include: [{ model: Album, where: { user_id: userId } }],
  });
  if (!photo) throw Object.assign(new Error('Photo not found'), { status: 404 });

  if (data.title       !== undefined) photo.title       = data.title;
  if (data.caption     !== undefined) photo.caption     = data.caption;
  if (data.category_id !== undefined) photo.category_id = data.category_id || null;
  await photo.save();
  return photo;
}

async function deletePhoto(photoId, userId) {
  const photo = await Photo.findOne({
    where: { id: photoId },
    include: [{ model: Album, where: { user_id: userId } }],
  });
  if (!photo) throw Object.assign(new Error('Photo not found'), { status: 404 });
  await photo.destroy();
}

async function searchPhotos(query) {
  const { q, category_id, photographer_id, page, limit: lim } = query;
  const pg = paginate({ page, limit: lim });

  const where = {};
  if (q) where.title = { [Op.like]: `%${q}%` };
  if (category_id) where.category_id = category_id;

  const albumWhere = {};
  if (photographer_id) albumWhere.user_id = photographer_id;

  const { count, rows } = await Photo.findAndCountAll({
    where,
    include: [
      { model: Album, where: Object.keys(albumWhere).length ? albumWhere : undefined, attributes: ['id', 'title', 'user_id'] },
      { model: Category, attributes: ['id', 'name'] },
    ],
    order: [['created_at', 'DESC']],
    limit: pg.limit,
    offset: pg.offset,
  });
  return { total: count, page: pg.page, limit: pg.limit, photos: rows };
}

module.exports = { getPhotosByUser, getPhotosByAlbum, getPhoto, updatePhoto, deletePhoto, searchPhotos };
