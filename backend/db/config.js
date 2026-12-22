// Used by sequelize-cli for migrations. The NestJS app reads the same env vars.
require('dotenv').config();

const storage = process.env.DB_STORAGE || 'data/mkff.sqlite';

module.exports = {
  development: { dialect: 'sqlite', storage, logging: false },
  test: { dialect: 'sqlite', storage: ':memory:', logging: false },
  production: { dialect: 'sqlite', storage, logging: false },
};
