import { PrismaClient, UserRole, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {

  const password = await bcrypt.hash(
    'Agent@123',
    10,
  );


  const agent = await prisma.user.create({

    data: {

      firstName: 'Sales',

      lastName: 'Agent',

      email: 'agent@test.com',

      mobile: '9999999998',

      password,

      role: UserRole.EMPLOYEE,

      status: UserStatus.ACTIVE,

    },

  });


  console.log(agent);

}


main()
.then(() => prisma.$disconnect())
.catch(async(e)=>{
  console.log(e);
  await prisma.$disconnect();
});