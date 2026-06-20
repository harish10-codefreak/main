const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
const config = require('../config');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.resolve(config.databasePath),
  logging: false,
});

// ─── User ─────────────────────────────────────────────────────────────────────
const User = sequelize.define('User', {
  id:       { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  email:    { type: DataTypes.STRING(120), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(255), allowNull: false },
  fullName: { type: DataTypes.STRING(100), allowNull: false },
  role:     { type: DataTypes.STRING(20), defaultValue: 'user' },
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });

// ─── Portfolio ────────────────────────────────────────────────────────────────
const Portfolio = sequelize.define('Portfolio', {
  id:          { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title:       { type: DataTypes.STRING(100), allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: '' },
  cover_photo: { type: DataTypes.STRING(255), defaultValue: '' },
}, { timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

// ─── Category ─────────────────────────────────────────────────────────────────
const Category = sequelize.define('Category', {
  id:          { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name:        { type: DataTypes.STRING(50), allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: '' },
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });

// ─── Album ────────────────────────────────────────────────────────────────────
const Album = sequelize.define('Album', {
  id:          { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title:       { type: DataTypes.STRING(100), allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: '' },
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });

// ─── Photo ────────────────────────────────────────────────────────────────────
const Photo = sequelize.define('Photo', {
  id:            { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  url:           { type: DataTypes.STRING(255), allowNull: false },
  thumbnail_url: { type: DataTypes.STRING(255), defaultValue: '' },
  title:         { type: DataTypes.STRING(100), defaultValue: '' },
  caption:       { type: DataTypes.TEXT, defaultValue: '' },
  view_count:    { type: DataTypes.INTEGER, defaultValue: 0 },
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });

// ─── Like ─────────────────────────────────────────────────────────────────────
const Like = sequelize.define('Like', {
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { timestamps: false });

// ─── Comment ──────────────────────────────────────────────────────────────────
const Comment = sequelize.define('Comment', {
  id:   { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  text: { type: DataTypes.TEXT, allowNull: false },
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });

// ─── Associations ─────────────────────────────────────────────────────────────
User.hasOne(Portfolio,  { foreignKey: 'user_id', onDelete: 'CASCADE' });
Portfolio.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Category, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Category.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Album,    { foreignKey: 'user_id', onDelete: 'CASCADE' });
Album.belongsTo(User,  { foreignKey: 'user_id' });

Album.hasMany(Photo,   { foreignKey: 'album_id', onDelete: 'CASCADE' });
Photo.belongsTo(Album, { foreignKey: 'album_id' });

Category.hasMany(Photo,   { foreignKey: 'category_id', onDelete: 'SET NULL' });
Photo.belongsTo(Category, { foreignKey: 'category_id' });

// Like: composite PK through junction
User.belongsToMany(Photo, { through: Like, foreignKey: 'user_id', as: 'LikedPhotos' });
Photo.belongsToMany(User, { through: Like, foreignKey: 'photo_id', as: 'Likers' });

User.hasMany(Comment,   { foreignKey: 'user_id', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'user_id' });

Photo.hasMany(Comment,   { foreignKey: 'photo_id', onDelete: 'CASCADE' });
Comment.belongsTo(Photo, { foreignKey: 'photo_id' });

module.exports = { sequelize, User, Portfolio, Category, Album, Photo, Like, Comment };
