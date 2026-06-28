import { app } from './app';
import { env } from './config/env';
import { sequelize } from './models';

async function bootstrap() {
  await sequelize.authenticate();
  app.listen(env.port, () => {
    console.log(`API running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start API', error);
  process.exit(1);
});
