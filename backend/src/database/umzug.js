import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from './sequelize.js';

export const migrator = new Umzug({
  migrations: {
    glob: 'src/database/migrations/*.js',
    resolve: ({ name, path, context }) => {
      // Resolve a importação dinâmica para módulos ESM
      return {
        name,
        up: async () => (await import(path)).up(context),
        down: async () => (await import(path)).down(context),
      };
    },
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});