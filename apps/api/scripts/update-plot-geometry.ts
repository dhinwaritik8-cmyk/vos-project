import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main(){

  await prisma.plot.update({

    where:{
      id:"cms340ipw00002gtn8dlot3jg"
    },

    data:{
      geometry:{
        x:7,
        y:8,
        width:15,
        height:15
      }
    }

  });


  console.log("✅ Plot geometry updated");

}


main()

.catch((e)=>{

console.error(e);

process.exit(1);

})

.finally(async()=>{

await prisma.$disconnect();

});