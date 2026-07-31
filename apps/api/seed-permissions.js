const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main(){

const permissions = [

"users.view",
"users.create",
"users.update",
"users.delete",

"leads.view",
"leads.create",
"leads.update",
"leads.delete",
"leads.assign",

"bookings.view",
"bookings.create",
"bookings.update",
"bookings.delete",

"projects.view",
"projects.create",
"projects.update",
"projects.delete",

"customers.view",
"customers.update",

"settings.view",
"settings.update"

];


for(const name of permissions){

await prisma.permission.upsert({

where:{
 name
},

update:{},

create:{
 name
}

});

}


console.log("✅ Permissions seeded");

}


main()
.then(()=>prisma.$disconnect())
.catch(e=>{
console.error(e);
prisma.$disconnect();
});
