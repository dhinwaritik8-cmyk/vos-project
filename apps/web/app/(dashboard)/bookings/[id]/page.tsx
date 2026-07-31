
"use client";

import { useParams } from "next/navigation";
import { useUpdateBooking, useBooking } from "@/features/bookings/hooks/use-bookings";
import {useState} from "react";
import AddPaymentModal from "@/features/bookings/components/AddPaymentModal";
import PaymentHistory from "@/features/bookings/components/PaymentHistory";
import {useBookingPaymentSummary} from "@/features/bookings/hooks/use-booking-payments";


export default function BookingDetailsPage(){

 const {id}=useParams<{id:string}>();

 const {
  data:booking,
  isLoading
 
}=useBooking(id);


 const {
  mutate:updateBooking
 }=useUpdateBooking();




const [showPayment,setShowPayment]=useState(false);


const {
 data:paymentSummary
}=useBookingPaymentSummary(id);


console.log(
  "PAYMENT SUMMARY =>",
  paymentSummary
);


 if(isLoading)
 return (
  <div className="p-6">
   Loading...
  </div>
 );


 if(!booking)
 return (
  <div className="p-6 text-red-600">
   Booking not found
  </div>
 );


 return (

 <div className="space-y-6 p-6">


  <div>
   <h1 className="text-3xl font-black">
    Booking Details
   </h1>

   <p className="mt-1 text-slate-500">
    {booking.bookingNumber}
   </p>
  </div>



  <div className="grid gap-4 md:grid-cols-5">

   <Card
    title="Booking Amount"
    value={`₹${booking.bookingAmount}`}
   />

   <Card
    title="Total Amount"
    value={`₹${booking.totalAmount}`}
   />

   <div className="rounded-2xl border bg-white p-5">

<p className="text-sm text-slate-500">
Status
</p>

<select

className="mt-2 min-h-[44px] rounded-xl border px-4"

value={booking.status}

onChange={(e)=>
 updateBooking({
  id,
  data:{
   status:e.target.value
  }
 })
}

>

<option value="PENDING">
PENDING
</option>

<option value="CONFIRMED">
CONFIRMED
</option>

<option value="PAYMENT_PENDING">
PAYMENT_PENDING
</option>

<option value="COMPLETED">
COMPLETED
</option>

<option value="CANCELLED">
CANCELLED
</option>

</select>

</div>

   <Card
    title="Plot"
    value={booking.plot?.plotNumber || "-"}
   />

   <Card
    title="Date"
    value={
     new Date(
      booking.bookingDate
     ).toLocaleDateString()
    }
   />

  </div>



  <div className="grid gap-6 lg:grid-cols-3">


   <section className="rounded-3xl border bg-white p-6 lg:col-span-2">

    <h2 className="mb-4 text-xl font-bold">
     Booking Information
    </h2>


    <Info
     label="Project"
     value={booking.project?.name}
    />


    <Info
     label="Plot Number"
     value={booking.plot?.plotNumber}
    />


    <Info
     label="Area"
     value={
      booking.plot?.area
      ? `${booking.plot.area} sq.ft`
      : "-"
     }
    />

   </section>



   <section className="rounded-3xl border bg-white p-6">

    <h2 className="mb-4 text-xl font-bold">
     Customer
    </h2>


    <Info
     label="Name"
     value={
 booking.customer
 ? `${booking.customer.firstName || ""} ${booking.customer.lastName || ""}`
 : booking.lead?.customerName
}
    />


    <Info
     label="Email"
     value={
 booking.customer?.email ||
 booking.lead?.email ||
 "-"
}
    />


    <Info
     label="Mobile"
     value={
 booking.customer?.mobile ||
 booking.lead?.mobile ||
 "-"
}
    />

   </section>


  </div>



<div className="grid gap-6 lg:grid-cols-3">


<section className="rounded-3xl border bg-white p-6">


<h2 className="mb-4 text-xl font-bold">
Payment Summary
</h2>


<Info
label="Total Paid"
value={`₹${paymentSummary?.totalPaid || 0}`}
/>


<Info
label="Remaining"
value={`₹${paymentSummary?.balance || 0}`}
/>



<button
onClick={()=>setShowPayment(true)}
className="mt-4 rounded-xl bg-black px-5 py-3 text-white"
>
Add Payment
</button>


</section>



<div className="lg:col-span-2">

<PaymentHistory
bookingId={id}
/>

</div>


</div>




{showPayment && (

<AddPaymentModal
bookingId={id}
onClose={()=>setShowPayment(false)}
/>

)}



 </div>

 );

}



function Card({
 title,
 value
}:{
 title:string;
 value:any;
}){

 return(
  <div className="rounded-2xl border bg-white p-5">

   <p className="text-sm text-slate-500">
    {title}
   </p>

   <p className="mt-2 text-2xl font-black">
    {value}
   </p>

  </div>
 );

}



function Info({
 label,
 value
}:{
 label:string;
 value?:any;
}){

 return(
  <div className="mb-4">

   <p className="text-sm text-slate-500">
    {label}
   </p>

   <p className="font-semibold">
    {value || "-"}
   </p>

  </div>
 );

}
