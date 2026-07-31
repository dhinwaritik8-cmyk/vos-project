import { PrismaClient } from '@prisma/client';
import { permissions } from '../../prisma/permissions';

const prisma = new PrismaClient();


async function main() {

  console.log('Creating permissions...');


  for (const name of permissions) {

    await prisma.permission.upsert({

      where:{
        name,
      },

      update:{},

      create:{
        name,
      },

    });

  }


  const allPermissions =
    await prisma.permission.findMany();



  const superAdmins = await prisma.user.findMany({
    where:{
      role:"SUPER_ADMIN",
    },
  });

  for(const user of superAdmins){

    await prisma.user.update({

      where:{
        id:user.id,
      },

      data:{

        permissions:{
          set:[],

          connect:
            allPermissions.map((p)=>({
              id:p.id,
            })),

        },

      },

    });

  }



  const employeePermissionNames = [

    "dashboard.view",

    "leads.view",
    "leads.update",

    "bookings.view",
    "bookings.update",

  ];



  const employeePermissions =
    await prisma.permission.findMany({

      where:{
        name:{
          in:employeePermissionNames,
        },
      },

    });



  const employees = await prisma.user.findMany({
    where:{
      role:"EMPLOYEE",
    },
  });


  for(const user of employees){

    await prisma.user.update({

      where:{
        id:user.id,
      },

      data:{

        permissions:{
          set:[],

          connect:
            employeePermissions.map((p)=>({
              id:p.id,
            })),

        },

      },

    });

  }



  console.log("✅ Permissions assigned");

}


main()

.catch(console.error)

.finally(async()=>{

 await prisma.$disconnect();

});
