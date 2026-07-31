
"use client";

import {useState} from "react";
import {useCreateBookingPayment} from "../hooks/use-booking-payments";


export default function AddPaymentModal({
 bookingId,
 onClose
}:{
 bookingId:string;
 onClose:()=>void;
}){


const {mutate:createPayment}=useCreateBookingPayment();


const [form,setForm]=useState({

amount:0,

paymentMode:"UPI",

transactionId:"",

receiptNumber:"",

notes:""

});



function submit(){

if(!form.amount || Number(form.amount)<=0){

alert("Enter valid payment amount");

return;

}


createPayment({

bookingId,

amount:Number(form.amount),

paymentMode:form.paymentMode,

transactionId:form.transactionId,

receiptNumber:form.receiptNumber,

notes:form.notes

},{
onSuccess(){
 onClose();
}
});


}



return (

<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">


<div className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4">


<h2 className="text-xl font-bold">
Add Payment
</h2>



<input
type="number"
placeholder="Amount"
className="w-full rounded-xl border p-3"
value={form.amount}
onChange={e=>
setForm({
...form,
amount:Number(e.target.value)
})
}
/>



<select
className="w-full rounded-xl border p-3"
value={form.paymentMode}
onChange={e=>
setForm({
...form,
paymentMode:e.target.value
})
}
>

<option value="UPI">
UPI
</option>

<option value="CASH">
CASH
</option>

<option value="BANK">
BANK
</option>

<option value="CHEQUE">
CHEQUE
</option>

</select>




<input
className="w-full rounded-xl border p-3"
placeholder="Transaction ID"
value={form.transactionId}
onChange={e=>
setForm({
...form,
transactionId:e.target.value
})
}
/>




<input
className="w-full rounded-xl border p-3"
placeholder="Receipt Number"
value={form.receiptNumber}
onChange={e=>
setForm({
...form,
receiptNumber:e.target.value
})
}
/>




<textarea
className="w-full rounded-xl border p-3"
placeholder="Notes"
value={form.notes}
onChange={e=>
setForm({
...form,
notes:e.target.value
})
}
/>



<button
onClick={submit}
className="w-full rounded-xl bg-black p-3 text-white"
>
Save Payment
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
