const app = require('./app');
const { sequelize } = require('./models');
const config = require('./config');

const PORT = config.port;

async function cleanupSqliteBackupTables() {
  if (sequelize.getDialect() !== 'sqlite') return;

  const backupTables = await sequelize.query(
    "SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%_backup'",
    { type: sequelize.QueryTypes.SELECT }
  );

  for (const table of backupTables) {
    const tableName = table.name;
    console.log(`ℹ️  Removing stale SQLite backup table: ${tableName}`);
    await sequelize.query(`DROP TABLE IF EXISTS \"${tableName}\";`);
  }
}

async function start() {
  try {
    await cleanupSqliteBackupTables();

    if (sequelize.getDialect() === 'sqlite') {
      await sequelize.query('PRAGMA foreign_keys = OFF;');
    }

    // Sync all Sequelize models to the SQLite database (creates tables if not existing)
    await sequelize.sync({ alter: true });
    console.log('✅  Database synced');

    if (sequelize.getDialect() === 'sqlite') {
      await sequelize.query('PRAGMA foreign_keys = ON;');
    }

    app.listen(PORT, () => {
      console.log(`🚀  Node.js backend running on http://localhost:${PORT}`);
      console.log(`    Auth  →  http://localhost:${PORT}/api/auth`);
      console.log(`    Portfolio → http://localhost:${PORT}/api/portfolio`);
    });
  } catch (err) {
    console.error('❌  Failed to start server:', err);
    process.exit(1);
  }
}

start();
