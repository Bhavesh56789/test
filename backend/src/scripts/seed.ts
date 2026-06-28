import bcrypt from 'bcryptjs';
import '../models';
import { Category, User, sequelize } from '../models';

async function main() {
  const passwordHash = await bcrypt.hash('Admin@123', 12);

  await User.findOrCreate({
    where: { email: 'admin@example.com' },
    defaults: { email: 'admin@example.com', passwordHash }
  });

  await Category.findOrCreate({ where: { name: 'Electronics' }, defaults: { name: 'Electronics' } });
  await Category.findOrCreate({ where: { name: 'Furniture' }, defaults: { name: 'Furniture' } });

  console.log('Seed data inserted successfully');
}

main()
  .then(async () => sequelize.close())
  .catch(async (error) => {
    console.error(error);
    await sequelize.close();
    process.exit(1);
  });
