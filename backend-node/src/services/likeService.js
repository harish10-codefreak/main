const { Like, Photo, User } = require('../models');

async function likePhoto(userId, photoId) {
  const photo = await Photo.findByPk(photoId);
  if (!photo) throw Object.assign(new Error('Photo not found'), { status: 404 });

  const [like, created] = await Like.findOrCreate({ where: { user_id: userId, photo_id: photoId } });
  if (!created) throw Object.assign(new Error('Already liked'), { status: 409 });
  return { liked: true };
}

async function unlikePhoto(userId, photoId) {
  const deleted = await Like.destroy({ where: { user_id: userId, photo_id: photoId } });
  if (!deleted) throw Object.assign(new Error('Like not found'), { status: 404 });
  return { liked: false };
}

async function getLikeCount(photoId) {
  const count = await Like.count({ where: { photo_id: photoId } });
  return { photo_id: photoId, count };
}

module.exports = { likePhoto, unlikePhoto, getLikeCount };
