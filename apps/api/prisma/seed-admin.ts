import { PrismaClient, UserRole, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {

  const permissions = [
  'users.view',
  'property.create',
  'property.update',
  'property.delete',
  'leads.view',
  'leads.update',
  'dashboard.view',
  'project.create',
  'project.update',
  'project.delete',
  'project.view',
];


  const createdPermissions: {
  id: string;
}[] = [];

for (const name of permissions) {

    
  const permission =
    await prisma.permission.upsert({
      where: {
        name,
      },
      update: {},
      create: {
        name,
      },
    });

  createdPermissions.push(permission);
}


  const password =
    await bcrypt.hash(
      'Password@123',
      10,
    );


  const user =
    await prisma.user.create({
      data: {

        firstName: 'Ritik',

        lastName: 'Dhinwa',

        email: 'ritik@example.com',

        mobile: '8888888888',

        password,

        role: UserRole.SUPER_ADMIN,

        status: UserStatus.ACTIVE,


        permissions: {
          connect: createdPermissions.map(
            (p) => ({
              id: p.id,
            }),
          ),
        },

      },

    });


  console.log('Admin created:', user.email);

}


main()
.then(() => prisma.$disconnect())
.catch(async (e) => {

  console.error(e);

  await prisma.$disconnect();

  process.exit(1);

});