import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Check if admin exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: 'admin@wickedsmokes.com' }
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        name: 'Store Owner',
        email: 'admin@wickedsmokes.com',
        password: 'admin123',
        role: 'owner'
      }
    });
    console.log('Admin user successfully seeded to PostgreSQL!');
  } else {
    console.log('Admin user already exists.');
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
