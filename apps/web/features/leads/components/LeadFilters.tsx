"use client";


import {
  Search,
} from "lucide-react";





export default function LeadFilters({

search,

setSearch,

status,

setStatus,

}:{

search:string;

setSearch:(value:string)=>void;

status:string;

setStatus:(value:string)=>void;

}){





return (

<div className="
rounded-3xl
border
bg-white
p-5
flex
gap-4
flex-wrap
">





<div className="
relative
flex-1
min-w-[250px]
">


<Search

size={18}

className="
absolute
left-3
top-3.5
text-slate-400
"

/>



<input

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

placeholder="
Search customer, mobile...
"

className="
w-full
rounded-xl
border
pl-10
pr-4
py-3
outline-none
"

/>



</div>








<select

value={status}

onChange={(e)=>
setStatus(e.target.value)
}

className="
rounded-xl
border
px-4
py-3
"

>


<option value="">

All Status

</option>


<option value="NEW">

New

</option>


<option value="CONTACTED">

Contacted

</option>


<option value="SITE_VISIT">

Site Visit

</option>


<option value="NEGOTIATION">

Negotiation

</option>


<option value="BOOKED">

Booked

</option>


<option value="LOST">

Lost

</option>


</select>





</div>

);


}