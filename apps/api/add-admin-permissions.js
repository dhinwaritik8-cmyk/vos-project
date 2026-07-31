const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main(){

const user = await prisma.user.findUnique({
 where:{
  email:"ritik@example.com"
 }
});


const permissions = await prisma.permission.findMany();


await prisma.user.update({

where:{
 id:user.id
},

data:{
 permissions:{
  connect: permissions.map(p=>({
   id:p.id
  }))
 }
}

});


console.log("✅ Admin permissions connected");

}

main()
.then(()=>prisma.$disconnect());
