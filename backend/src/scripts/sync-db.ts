import '../models';
import { sequelize } from '../models';

async function main() {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  console.log('Database synced successfully');
}

main()
  .then(async () => sequelize.close())
  .catch(async (error) => {
    console.error(error);
    await sequelize.close();
    process.exit(1);
  });
