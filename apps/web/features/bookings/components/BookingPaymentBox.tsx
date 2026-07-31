
"use client";

import {useState} from "react";

export default function BookingPaymentBox(){

const [amount,setAmount]=useState("");

return (

<div className="rounded-2xl border bg-white p-6 space-y-4">

<h2 className="text-xl font-bold">
Add Payment
</h2>


<input
className="w-full rounded-xl border p-3"
placeholder="Payment Amount"
type="number"
value={amount}
onChange={e=>setAmount(e.target.value)}
/>


<select className="w-full rounded-xl border p-3">

<option>
CASH
</option>

<option>
BANK
</option>

<option>
UPI
</option>

</select>


<button
className="rounded-xl bg-black px-6 py-3 text-white"
>
Add Payment
</button>


</div>

)

}
