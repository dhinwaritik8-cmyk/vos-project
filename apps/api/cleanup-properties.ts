import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  const duplicates = await prisma.property.groupBy({
    by: [
      "projectId",
      "title",
    ],
    _count: {
      id: true,
    },
    having: {
      id: {
        _count: {
          gt: 1,
        },
      },
    },
  });


  console.log("Duplicates:", duplicates);


  for (const item of duplicates) {

    const records =
      await prisma.property.findMany({
        where:{
          projectId:item.projectId,
          title:item.title,
        },
        orderBy:{
          createdAt:"asc",
        },
      });


    const keep = records[0];


    const deleteIds =
      records
      .slice(1)
      .map(r=>r.id);



    await prisma.property.deleteMany({

      where:{
        id:{
          in:deleteIds,
        },
      },

    });


    console.log(
      "Kept:",
      keep.id,
      "Deleted:",
      deleteIds.length
    );

  }

}


main()
.then(()=>{

console.log("Done");
process.exit();

})
.catch((e)=>{

console.error(e);
process.exit(1);

});