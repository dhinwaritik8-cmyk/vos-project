import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();


async function main() {


  const permissions = [

    'dashboard.view',

    'leads.view',

    'leads.update',

    'followups.create',

    'sitevisit.create',

  ];



  const createdPermissions: {
    id: string;
  }[] = [];




  for (const name of permissions) {


    const permission =
      await prisma.permission.upsert({

        where:{
          name,
        },

        update:{},

        create:{
          name,
        },

      });


    createdPermissions.push(permission);


  }







  await prisma.user.update({

    where:{

      email:'amit.dhaka@test.com',

    },


    data:{


      permissions:{

        connect:

        createdPermissions.map(

          (p)=>({

            id:p.id,

          })

        ),

      },


    },


  });






  console.log(
    'Agent permissions added'
  );


}



main()

.then(()=>prisma.$disconnect())

.catch(async(e)=>{

 console.log(e);

 await prisma.$disconnect();

});