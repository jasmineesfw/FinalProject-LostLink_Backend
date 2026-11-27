import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../../users/entities/user.entity';

export async function seedUsers(dataSource: DataSource) {
  const userRepository = dataSource.getRepository(User);

  const users = [
    {
      name: 'Admin LostLink',
      email: 'admin@lostlink.com',
      password: 'Admin123!',
      role: UserRole.ADMIN,
    },
    {
      name: 'Staff LostLink',
      email: 'staff@lostlink.com',
      password: 'Staff123!',
      role: UserRole.STAFF,
    },
  ];

  for (const userData of users) {
    const existingUser = await userRepository.findOne({
      where: { email: userData.email },
    });

    if (existingUser) {
      console.log(`${userData.email} already exists.`);
      continue;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = userRepository.create({
      ...userData,
      password: hashedPassword,
    });

    await userRepository.save(newUser);

    console.log(`${userData.role} account created.`);
  }
}
