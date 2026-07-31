import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


async function main(){

await prisma.projectLayout.update({

where:{
id:"cms33w0es00052grclfqqu6fr"
},

data:{
projectId:"cms2b4x8i000b2ge3ym4h0zcs"
}

});


console.log("✅ Layout moved to correct project");


}


main()

.catch((e)=>{

console.error(e);

process.exit(1);

})

.finally(async()=>{

await prisma.$disconnect();

});