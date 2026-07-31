
"use client";

import {
useBookingPayments
} from "../hooks/use-booking-payments";


export default function PaymentHistory({
bookingId
}:{
bookingId:string
}){


const {
data:payments=[]
}=useBookingPayments(bookingId);



return (

<div className="rounded-3xl border bg-white p-6">


<h2 className="mb-5 text-xl font-bold">
Payment History
</h2>


{
payments.length===0 ?

<p className="text-slate-500">
No payments yet
</p>


:

<div className="space-y-4">

{
payments.map((p:any)=>(

<div
key={p.id}
className="rounded-2xl border p-4 space-y-2"
>


<div className="flex justify-between">

<span className="font-bold">
₹{p.amount}
</span>

<span className="text-sm text-slate-500">
{p.paymentMode}
</span>

</div>


<div className="text-sm">

Receipt:
<b>
 {p.receiptNumber || "-"}
</b>

</div>


<div className="text-sm text-slate-500">

Date:
{
new Date(
p.createdAt
).toLocaleDateString()
}

</div>



<button
onClick={()=>window.print()}
className="rounded-xl border px-4 py-2 text-sm"
>
Print Receipt
</button>


</div>

))

}

</div>

}


</div>

)

}
