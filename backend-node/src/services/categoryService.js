const { Category, Photo } = require('../models');

async function getCategories(userId) {
  return Category.findAll({ where: { user_id: userId }, order: [['name', 'ASC']] });
}

async function getCategory(id, userId) {
  const cat = await Category.findOne({ where: { id, user_id: userId }, include: [{ model: Photo }] });
  if (!cat) throw Object.assign(new Error('Category not found'), { status: 404 });
  return cat;
}

async function createCategory(userId, { name, description }) {
  return Category.create({ name, description: description || '', user_id: userId });
}

async function updateCategory(id, userId, data) {
  const cat = await Category.findOne({ where: { id, user_id: userId } });
  if (!cat) throw Object.assign(new Error('Category not found'), { status: 404 });
  if (data.name !== undefined)        cat.name = data.name;
  if (data.description !== undefined) cat.description = data.description;
  await cat.save();
  return cat;
}

async function deleteCategory(id, userId) {
  const cat = await Category.findOne({ where: { id, user_id: userId } });
  if (!cat) throw Object.assign(new Error('Category not found'), { status: 404 });
  await cat.destroy();
}

async function assignPhotoToCategory(categoryId, photoId, userId) {
  const cat = await Category.findOne({ where: { id: categoryId, user_id: userId } });
  if (!cat) throw Object.assign(new Error('Category not found'), { status: 404 });
  const photo = await Photo.findByPk(photoId);
  if (!photo) throw Object.assign(new Error('Photo not found'), { status: 404 });
  photo.category_id = categoryId;
  await photo.save();
  return photo;
}

async function removePhotoFromCategory(categoryId, photoId, userId) {
  const cat = await Category.findOne({ where: { id: categoryId, user_id: userId } });
  if (!cat) throw Object.assign(new Error('Category not found'), { status: 404 });
  const photo = await Photo.findOne({ where: { id: photoId, category_id: categoryId } });
  if (!photo) throw Object.assign(new Error('Photo not in this category'), { status: 404 });
  photo.category_id = null;
  await photo.save();
}

module.exports = { getCategories, getCategory, createCategory, updateCategory, deleteCategory, assignPhotoToCategory, removePhotoFromCategory };
