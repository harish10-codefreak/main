const { Comment, User, Photo } = require('../models');

async function getComments(photoId) {
  return Comment.findAll({
    where: { photo_id: photoId },
    include: [{ model: User, attributes: ['id', 'fullName'] }],
    order: [['created_at', 'ASC']],
  });
}

async function addComment(userId, photoId, text) {
  const photo = await Photo.findByPk(photoId);
  if (!photo) throw Object.assign(new Error('Photo not found'), { status: 404 });
  const comment = await Comment.create({ user_id: userId, photo_id: photoId, text });
  return comment.reload({ include: [{ model: User, attributes: ['id', 'fullName'] }] });
}

async function deleteComment(id, userId) {
  const comment = await Comment.findOne({ where: { id, user_id: userId } });
  if (!comment) throw Object.assign(new Error('Comment not found'), { status: 404 });
  await comment.destroy();
}

module.exports = { getComments, addComment, deleteComment };
