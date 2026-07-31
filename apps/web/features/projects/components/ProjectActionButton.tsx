
"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";


export default function ProjectActionButton({
  slug,
}:{
  slug:string;
}){

const user =
useAuthStore(
(state)=>state.user
);


if(user){

return (

<Link
href={`/projects-list/${slug}`}
className="
inline-flex
items-center
gap-2
font-semibold
text-emerald-600
"
>

View Details

<ArrowRight size={18}/>

</Link>

)

}


return (

<Link
href={`/login?redirect=/projects-list/${slug}`}
className="
inline-flex
items-center
gap-2
font-semibold
text-emerald-600
"
>

Enquire Now

<ArrowRight size={18}/>

</Link>

)

}
