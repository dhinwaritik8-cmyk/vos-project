"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useCreateUser } from "../hooks/useUsers";


export default function CreateEmployeeModal({
  onClose,
}:{
  onClose:()=>void;
}){

const {mutate,isPending}=useCreateUser();


const [form,setForm]=useState({
 firstName:"",
 lastName:"",
 email:"",
 mobile:"",
 password:"",
});


function submit(){

mutate(form,{
 onSuccess(){
  onClose();
 }
});

}


return (

<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

<div className="w-full max-w-md rounded-2xl bg-white p-6">

<div className="flex justify-between mb-5">

<h2 className="text-xl font-bold">
Add Employee
</h2>

<button onClick={onClose}>
<X/>
</button>

</div>


<div className="space-y-3">


{([
["firstName","First Name"],
["lastName","Last Name"],
["email","Email"],
["mobile","Mobile"],
["password","Password"]
] as const).map(([key,label])=>(

<input
key={key}
placeholder={label}
type={key==="password"?"password":"text"}
className="w-full rounded-lg border px-4 py-2"
value={(form as any)[key]}
onChange={(e)=>
setForm({
...form,
[key]:e.target.value
})
}
/>

))}


<button
disabled={isPending}
onClick={submit}
className="w-full rounded-lg bg-black py-3 text-white"
>

{isPending?"Creating...":"Create Employee"}

</button>


</div>

</div>

</div>

)

}
