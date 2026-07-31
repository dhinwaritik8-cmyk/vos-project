const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main(){

const password = await bcrypt.hash(
  "Password@123",
  10
);


// SUPER ADMIN

await prisma.user.upsert({

 where:{
  email:"ritik@example.com"
 },

 update:{
  role:"SUPER_ADMIN",
  status:"ACTIVE"
 },

 create:{

  firstName:"Ritik",
  lastName:"Dhinwa",
  email:"ritik@example.com",
  password,

  role:"SUPER_ADMIN",
  status:"ACTIVE"

 }

});


// EMPLOYEE

await prisma.user.upsert({

 where:{
  email:"amit.dhaka@test.com"
 },

 update:{
  role:"EMPLOYEE",
  status:"ACTIVE"
 },

 create:{

  firstName:"Amit",
  lastName:"Dhaka",
  email:"amit.dhaka@test.com",
  password,

  role:"EMPLOYEE",
  status:"ACTIVE"

 }

});


console.log("Users created");

}


main()
.then(()=>prisma.$disconnect())
.catch(e=>{
 console.error(e);
 prisma.$disconnect();
});
