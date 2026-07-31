import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {

  const password = await bcrypt.hash(
    'Password@123',
    10,
  );

  await prisma.user.update({

    where: {
      email: 'agent@test.com',
    },

    data: {
      password,
    },

  });

  console.log('Agent password updated');

}

main()
.then(() => {
  console.log('Done');
  process.exit(0);
})
.catch((error) => {
  console.error(error);
  process.exit(1);
});