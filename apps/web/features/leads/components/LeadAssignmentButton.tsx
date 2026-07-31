"use client";


import {
  useState,
} from "react";


import {
  UserPlus,
} from "lucide-react";


import LeadAssignmentModal from "./LeadAssignmentModal";


import {
  useAgents,
} from "../hooks/use-agents";


import {
  hasPermission,
} from "@/lib/permissions";





export default function LeadAssignmentButton({

leadId,

}:{

leadId:string;

}){



const [open,setOpen] =
useState(false);




const canAssign =
hasPermission(
"leads.assign"
);






const {
data:agents,
}
=
useAgents();





if(!canAssign){

return null;

}





return (

<>


<button

onClick={()=>setOpen(true)}

className="
inline-flex
items-center
gap-2
rounded-xl
bg-blue-600
px-4
py-2
text-white
font-bold
text-sm
"

>

<UserPlus size={16}/>

Assign

</button>







{

open && (

<LeadAssignmentModal

leadId={leadId}

agents={agents || []}

onClose={()=>setOpen(false)}

/>

)

}



</>

);


}