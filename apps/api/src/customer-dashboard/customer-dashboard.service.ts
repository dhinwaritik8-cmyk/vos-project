import {
 Injectable,
} from '@nestjs/common';

import {
 PrismaService,
} from '../prisma/prisma.service';



@Injectable()
export class CustomerDashboardService {


constructor(
private readonly prisma:PrismaService
){}





async getDashboard(
userId:string
){


const leads =
await this.prisma.lead.findMany({

where:{
userId,
},


include:{


property:true,


agent:{


select:{


id:true,

firstName:true,

lastName:true,

email:true,

mobile:true,


},


},


siteVisits:true,


},


});





const siteVisits =
await this.prisma.siteVisit.findMany({

where:{

lead:{

userId,

},

},


include:{

lead:true,

},


});




const bookings =
await this.prisma.booking.findMany({

where:{
customerId:userId,
},


include:{


project:{
select:{
id:true,
name:true,
location:true,
},
},


plot:true,


payments:true,


},


orderBy:{
createdAt:'desc',
},


});



const totalPaid =
bookings.reduce(
(sum,b)=>
sum +
b.payments.reduce(
(p,payment)=>p+payment.amount,
0
),
0
);



const totalPending =
bookings.reduce(
(sum,b)=>
sum +
(b.totalAmount -
b.payments.reduce(
(p,payment)=>p+payment.amount,
0
)),
0
);






return {


leads,

siteVisits,

bookings,

stats:{

totalBookings:bookings.length,

totalPaid,

totalPending,

},


};


}



}