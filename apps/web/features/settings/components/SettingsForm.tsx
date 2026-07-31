"use client";

import { useState } from "react";
import {
  Building2,
  Share2,
  Search,
  Save,
} from "lucide-react";

import {
  useSettings,
  useUpdateSettings,
} from "../hooks/useSettings";


export default function SettingsForm(){

const {data,isLoading}=useSettings();

const {mutate,isPending}=useUpdateSettings();


const [form,setForm]=useState<any>({});


if(isLoading)
return <div className="p-8">Loading settings...</div>;


const values={
...data,
...form
};


function update(
key:string,
value:string
){

setForm({
...form,
[key]:value
});

}


function save(){

mutate(values);

}


const inputClass =
"w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10";


return (

<div className="space-y-6">


<Card
icon={<Building2 size={20}/>}
title="Company Profile"
>

<div className="grid gap-5 md:grid-cols-2">

<Field
label="Company Name"
value={values.companyName}
onChange={(v:string)=>update("companyName",v)}
className={inputClass}
/>

<Field
label="Phone"
value={values.phone}
onChange={(v:string)=>update("phone",v)}
className={inputClass}
/>

<Field
label="Email"
value={values.email}
onChange={(v:string)=>update("email",v)}
className={inputClass}
/>

<Field
label="Website"
value={values.website}
onChange={(v:string)=>update("website",v)}
className={inputClass}
/>

</div>


<Field
label="Address"
value={values.address}
onChange={(v:string)=>update("address",v)}
className={inputClass}
/>


</Card>



<Card
icon={<Share2 size={20}/>}
title="Social Media"
>

<div className="grid gap-5 md:grid-cols-2">

{
[
"facebook",
"instagram",
"linkedin",
"youtube",
"whatsapp"
].map((x:any)=>(

<Field
key={x}
label={x}
value={values[x]}
onChange={(v:string)=>update(x,v)}
className={inputClass}
/>

))
}

</div>

</Card>




<Card
icon={<Search size={20}/>}
title="SEO Settings"
>

<Field
label="SEO Title"
value={values.seoTitle}
onChange={(v:string)=>update("seoTitle",v)}
className={inputClass}
/>


<Field
label="SEO Description"
value={values.seoDescription}
onChange={(v:string)=>update("seoDescription",v)}
className={inputClass}
/>


</Card>



<button

onClick={save}

disabled={isPending}

className="
flex items-center gap-2
rounded-xl bg-black
px-6 py-3
text-white
shadow-lg
hover:opacity-90
"

>

<Save size={18}/>

{
isPending
?"Saving..."
:"Save Changes"
}

</button>


</div>

)

}





function Card({
icon,
title,
children
}:any){

return (

<div className="
rounded-2xl
border
bg-white
p-6
shadow-sm
">

<div className="
mb-6
flex
items-center
gap-3
border-b
pb-4
">

<div className="
rounded-xl
bg-slate-100
p-3
">

{icon}

</div>

<h2 className="text-xl font-bold">
{title}
</h2>

</div>


<div className="space-y-5">
{children}
</div>


</div>

)

}





function Field({
label,
value,
onChange,
className
}:any){

return (

<div>

<label className="
mb-2
block
text-sm
font-medium
text-slate-600
">

{label}

</label>


<input

className={className}

value={value || ""}

onChange={(e)=>
onChange(e.target.value)
}

/>


</div>

)

}
