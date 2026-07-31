
"use client";

import {useQuery} from "@tanstack/react-query";
import API from "@/lib/api";


export default function AgentFollowupsPage(){


const {
data:followups=[],
isLoading
}=useQuery({

queryKey:[
"agent-followups"
],

queryFn:async()=>{

const res=await API.get(
"/lead-followups/pending/my"
);

return res.data;

}

});



if(isLoading)
return (
<div className="p-6">
Loading followups...
</div>
);



return (

<div className="space-y-6 p-6">


<h1 className="text-3xl font-black">
My Followups
</h1>


{
followups.length ?


<div className="grid gap-5">


{
followups.map((item:any)=>(

<div
key={item.id}
className="rounded-2xl border bg-white p-6"
>


<div className="flex justify-between">


<div>

<h2 className="font-bold text-lg">
{item.lead?.customerName}
</h2>


<p className="text-sm text-slate-500">
{item.lead?.mobile}
</p>

</div>


<span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">
{item.status}
</span>


</div>



<div className="mt-4 space-y-2">


<p>
Date:
<b>
 {new Date(item.followUpDate).toLocaleDateString()}
</b>
</p>


<p>
Project:
<b>
 {item.lead?.project?.name || "-"}
</b>
</p>


<p>
Note:
<b>
 {item.note || "-"}
</b>
</p>


</div>


</div>

))

}


</div>


:

<div className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-500">
No pending followups.
</div>


}


</div>

)

}
