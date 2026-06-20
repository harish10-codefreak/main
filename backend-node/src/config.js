require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

module.exports = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET_KEY || 'dev-jwt-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  databasePath: process.env.DATABASE_PATH || './photography.db',
  aws: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    bucketName: process.env.AWS_BUCKET_NAME,
    region: process.env.AWS_REGION || 'us-east-1',
  },
  corsOrigins: ['http://localhost:4200', 'http://localhost:4200'],
  maxFileSize: 16 * 1024 * 1024, // 16 MB
  allowedMimeTypes: ['image/png', 'image/jpg', 'image/jpeg', 'image/gif'],
};
