import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {

  const password = await bcrypt.hash(
    "Password@123",
    10
  );

  const user = await prisma.user.update({
    where: {
      email: "admin@vasundhara.com",
    },
    data: {
      password,
    },
  });

  console.log("Password reset for:", user.email);

}

main()
  .finally(() => prisma.$disconnect());