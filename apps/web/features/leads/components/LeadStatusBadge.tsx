import {
  cn,
} from "@/lib/utils";



export default function LeadStatusBadge({

  status,

}:{

  status:string;

}){



const styles:any = {


  NEW:
  "bg-blue-100 text-blue-700",


  CONTACTED:
  "bg-yellow-100 text-yellow-700",


  SITE_VISIT:
  "bg-purple-100 text-purple-700",


  NEGOTIATION:
  "bg-orange-100 text-orange-700",


  BOOKED:
  "bg-green-100 text-green-700",


  LOST:
  "bg-red-100 text-red-700",


};





return (

<span

className={cn(

"px-3 py-1 rounded-full text-xs font-bold",

styles[status] ||

"bg-slate-100 text-slate-700"

)}

>

{status?.replace(
"_",
" "
)}

</span>

);


}