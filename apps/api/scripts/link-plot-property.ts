import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  await prisma.plot.update({

    where: {
      id: "cms340ipw00002gtn8dlot3jg",
    },

    data: {
      propertyId: "cms32kkh500062gujzhsyiyyu",
    },

  });


  console.log("✅ Plot linked with property");

}


main()

  .catch((error) => {

    console.error(error);

    process.exit(1);

  })

  .finally(async () => {

    await prisma.$disconnect();

  });