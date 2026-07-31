
"use client";

import {useState} from "react";
import {useConvertBooking} from "../hooks/use-leads";


export default function ConvertBookingModal({
 lead,
 onClose,
 onSuccess,
}:{
 lead:any;
 onClose:()=>void;
 onSuccess?:()=>void;
}){


const {mutate:convertBooking}=useConvertBooking();

const [amount,setAmount]=useState(50000);


function submit(){

 console.log("BOOKING SUBMIT START", {
  lead,
  userId: lead.userId,
  projectId: lead.projectId,
  plotId: lead.plotId,
  amount
 });


 convertBooking(
  {
   id:lead.id,

   data:{
    userId:lead.userId,
    projectId:lead.projectId,
    plotId:lead.plotId,
    bookingAmount:Number(amount),
   }
  },
  {
   onSuccess(){
    onClose();
   }
  }
 );

}


return (

<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

<div className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4">


<h2 className="text-xl font-bold">
Convert To Booking
</h2>


<div className="rounded-xl border p-3">

<p className="text-xs text-slate-500">
Customer
</p>

<p className="font-semibold">
{lead.customerName || 
`${lead.user?.firstName || ""} ${lead.user?.lastName || ""}`}
</p>

</div>



<div className="rounded-xl border p-3">

<p className="text-xs text-slate-500">
Project
</p>

<p className="font-semibold">
{lead.project?.name || "-"}
</p>

</div>



<div className="rounded-xl border p-3">

<p className="text-xs text-slate-500">
Plot / Property
</p>

<p className="font-semibold">
{
 lead.plot?.plotNumber
 ||
 lead.property?.name
 ||
 "-"
}
</p>

</div>



<input

type="number"

value={amount}

onChange={(e)=>setAmount(Number(e.target.value))}

className="w-full rounded-xl border p-3"

placeholder="Booking Amount"

/>



<button

onClick={submit}

className="w-full rounded-xl bg-black p-3 text-white"

>
Confirm Booking
</button>



<button

onClick={onClose}

className="w-full rounded-xl border p-3"

>
Cancel
</button>


</div>

</div>

)

}
