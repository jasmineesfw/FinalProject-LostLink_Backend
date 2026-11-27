import 'dotenv/config';
import { DataSource } from 'typeorm';
import { seedUsers } from './seeds/users.seed';
import { User } from '../users/entities/user.entity';
import { Report } from '../reports/entities/report.entity';
import { Claim } from '../claims/entities/claim.entity';
import { Category } from '../categories/entities/category.entity';

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  ssl: {
    rejectUnauthorized: false,
  },

  entities: [User, Report, Claim, Category],
});

async function runSeed() {
  try {
    await dataSource.initialize();

    console.log('Database connected successfully.');

    await seedUsers(dataSource);

    console.log('Seeding completed!');
  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
    }
  }
}

runSeed();
