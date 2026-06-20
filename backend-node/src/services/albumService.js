const { Album, Photo } = require('../models');

function paginate(query) {
  const page  = Math.max(parseInt(query.page  || 1), 1);
  const limit = Math.min(parseInt(query.limit || 20), 100);
  return { limit, offset: (page - 1) * limit, page };
}

async function getAlbums(userId, query) {
  const { limit, offset, page } = paginate(query);
  const { count, rows } = await Album.findAndCountAll({
    where: { user_id: userId },
    include: [{ model: Photo }],
    order: [['created_at', 'DESC']],
    limit, offset,
  });
  return { total: count, page, limit, albums: rows };
}

async function createAlbum(userId, { title, description }) {
  return Album.create({ title, description: description || '', user_id: userId });
}

async function getAlbum(albumId, userId) {
  const album = await Album.findOne({
    where: { id: albumId, user_id: userId },
    include: [{ model: Photo }],
  });
  if (!album) throw Object.assign(new Error('Album not found'), { status: 404 });
  return album;
}

async function updateAlbum(albumId, userId, data) {
  const album = await Album.findOne({ where: { id: albumId, user_id: userId } });
  if (!album) throw Object.assign(new Error('Album not found'), { status: 404 });
  if (data.title !== undefined)       album.title = data.title;
  if (data.description !== undefined) album.description = data.description;
  await album.save();
  return album;
}

async function deleteAlbum(albumId, userId) {
  const album = await Album.findOne({ where: { id: albumId, user_id: userId } });
  if (!album) throw Object.assign(new Error('Album not found'), { status: 404 });
  await album.destroy();
}

module.exports = { getAlbums, createAlbum, getAlbum, updateAlbum, deleteAlbum };
