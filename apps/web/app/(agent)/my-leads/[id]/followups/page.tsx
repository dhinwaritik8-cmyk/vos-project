"use client";

import {useParams,useRouter} from "next/navigation";
import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import API from "@/lib/api";
import {
ArrowLeft,
Phone,
MessageCircle,
CheckCircle
} from "lucide-react";


export default function FollowupsPage(){


const router=useRouter();

const queryClient=useQueryClient();


const completeMutation=useMutation({

mutationFn:async(id:string)=>{

return API.patch(
`/lead-followups/${id}/status`,
{
status:"COMPLETED"
}
);

},

onSuccess:()=>{

queryClient.invalidateQueries({
queryKey:["followups",id]
});

}

});

const {id}=useParams<{id:string}>();


const {data=[]}=useQuery({

queryKey:["followups",id],

queryFn:async()=>{

const res=await API.get(
`/lead-followups/${id}`
);

return res.data;

}

});



return (

<div className="space-y-6 p-8">


<button
onClick={()=>router.back()}
className="
flex
items-center
gap-2
rounded-xl
border
px-4
py-2
font-bold
"
>

<ArrowLeft size={18}/>
Back

</button>



<h1 className="text-3xl font-black">
Follow Ups
</h1>



<div className="space-y-5">


{
data.length===0 ?

<div className="rounded-3xl bg-white border p-8">
No follow ups yet
</div>


:

data.map((item:any)=>(


<div
key={item.id}
className="
rounded-3xl
bg-white
border
p-8
space-y-6
"
>


<div className="flex justify-between">


<div>

<h2 className="text-2xl font-black">

{item.lead?.customerName || "-"}

</h2>


<p className="text-slate-500">

{item.lead?.mobile}

</p>


</div>



<span
className="
rounded-full
bg-yellow-100
px-4
py-2
font-bold
text-yellow-700
"
>

{item.status}

</span>


</div>




<div className="grid md:grid-cols-3 gap-5">


<div className="rounded-2xl bg-slate-50 p-5">

<p className="text-sm text-slate-500">
Project
</p>

<p className="font-bold">
{item.lead?.project?.name || item.lead?.property?.project?.name || "-"}
</p>

</div>



<div className="rounded-2xl bg-slate-50 p-5">

<p className="text-sm text-slate-500">
Property
</p>

<p className="font-bold">
{item.lead?.property?.title || "-"}
</p>

</div>



<div className="rounded-2xl bg-slate-50 p-5">

<p className="text-sm text-slate-500">
Follow Up Date
</p>

<p className="font-bold">
{new Date(item.followUpDate).toLocaleString()}
</p>

</div>


</div>




<div>

<p className="text-sm text-slate-500">
Note
</p>

<p className="font-bold">
{item.note || "-"}
</p>

</div>




<div className="flex gap-3">


<a
href={`tel:${item.lead?.mobile}`}
className="
rounded-xl
bg-green-600
px-5
py-3
text-white
font-bold
"
>

<Phone className="inline mr-2" size={18}/>
Call

</a>




<a
href={`https://wa.me/91${item.lead?.mobile}`}
target="_blank"
className="
rounded-xl
bg-emerald-500
px-5
py-3
text-white
font-bold
"
>

<MessageCircle className="inline mr-2" size={18}/>
WhatsApp

</a>




<button
onClick={()=>completeMutation.mutate(item.id)}
className="
rounded-xl
bg-black
px-5
py-3
text-white
font-bold
"
>

<CheckCircle className="inline mr-2" size={18}/>
Complete

</button>


</div>


</div>


))

}


</div>


</div>

)

}
