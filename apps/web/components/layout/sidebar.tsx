"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";


import {
  HomeIcon,
  BuildingOfficeIcon,
  UsersIcon,
  UserGroupIcon,
  PhotoIcon,
  StarIcon,
  Cog6ToothIcon,
  ShieldCheckIcon,
  UserCircleIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";


import {
  useAuthStore,
} from "@/store/auth.store";





const sections = [

{
title:"Main",

items:[

{
name:"Dashboard",
href:"/dashboard",
icon:HomeIcon,
roles:[
"SUPER_ADMIN"
],
},

{
name:"Dashboard",
href:"/employee-dashboard",
icon:HomeIcon,
roles:[
"EMPLOYEE"
],
},

{
name:"Dashboard",
href:"/customer-dashboard",
icon:HomeIcon,
roles:[
"CUSTOMER"
],
},


]

},




{
title:"Real Estate",

items:[


{
name:"Projects",
href:"/projects",
icon:BuildingOfficeIcon,
roles:[
"SUPER_ADMIN"
],
},







]

},






{
title:"CRM",

items:[


{
name:"Lead Dashboard",
href:"/lead-dashboard",
icon:ClipboardDocumentListIcon,
roles:[
"SUPER_ADMIN"
],
},

{
name:"Leads",
href:"/leads",
icon:UserGroupIcon,
roles:[
"SUPER_ADMIN"
],
},


{
name:"Enquiries",
href:"/enquiries",
icon:ClipboardDocumentListIcon,
roles:[
"SUPER_ADMIN"
],
},




{
name:"Bookings",
href:"/bookings",
icon:ClipboardDocumentListIcon,
roles:[
"SUPER_ADMIN"
],
},



{
name:"Customers",
href:"/customers",
icon:UserGroupIcon,
roles:[
"SUPER_ADMIN"
],
},



]

},







{
title:"Agent",

items:[

{
name:"Dashboard",
href:"/employee-dashboard",
icon:HomeIcon,
roles:[
"EMPLOYEE"
],
},

{
name:"My Leads",
href:"/my-leads",
icon:ClipboardDocumentListIcon,
roles:[
"EMPLOYEE"
],
},

{
name:"My Bookings",
href:"/bookings",
icon:BuildingOfficeIcon,
roles:[
"EMPLOYEE"
],
},

{
name:"My Followups",
href:"/followups",
icon:ClipboardDocumentListIcon,
roles:[
"EMPLOYEE"
],
},

{
name:"Profile",
href:"/profile",
icon:UserCircleIcon,
roles:[
"EMPLOYEE"
],
},

]

},


{
title:"Customer",

items:[


{
name:"Dashboard",
href:"/customer-dashboard",
icon:ClipboardDocumentListIcon,
roles:[
"CUSTOMER"
],
},


{
name:"My Bookings",
href:"/customer-bookings",
icon:BuildingOfficeIcon,
roles:[
"CUSTOMER"
],
},



]

},







{
title:"Content",

items:[


{
name:"Media",
href:"/media",
icon:PhotoIcon,
roles:[
"SUPER_ADMIN"
],
},



{
name:"Reviews",
href:"/reviews",
icon:StarIcon,
roles:[
"SUPER_ADMIN"
],
},



]

},







{
title:"Administration",

items:[


{
name:"Users",
href:"/users",
icon:UserCircleIcon,
roles:[
"SUPER_ADMIN"
],
},



{
name:"Roles",
href:"/roles",
icon:ShieldCheckIcon,
roles:[
"SUPER_ADMIN"
],
},



{
name:"Settings",
href:"/settings",
icon:Cog6ToothIcon,
roles:[
"SUPER_ADMIN"
],
},



]

},



];








export default function Sidebar(){



const pathname =
usePathname();



const user =
useAuthStore(
(state)=>state.user
);



const role =
user?.role;

console.log("SIDEBAR USER:", user);
console.log("SIDEBAR ROLE:", role);





return (

<aside className="
fixed
left-0
top-0
z-40
hidden
h-screen
w-72
border-r
border-slate-200
bg-white
lg:block
">



<div className="
border-b
border-slate-200
p-6
">


<div className="
flex
items-center
gap-3
">


<div className="
flex
h-12
w-12
items-center
justify-center
rounded-xl
bg-emerald-600
text-xl
font-bold
text-white
">

V

</div>



<div>

<h1 className="
text-xl
font-bold
">

VOS

</h1>


<p className="
text-xs
text-slate-500
">

Vasundhara OS

</p>


</div>


</div>


</div>






<nav className="
space-y-7
overflow-y-auto
p-5
">



{
sections.map(
(section)=>{


const items =
section.items.filter(
(item)=>
item.roles.includes(
role || ""
)
);



if(!items.length)
return null;



return (

<div
key={section.title}
>


<p className="
mb-3
px-3
text-xs
font-semibold
uppercase
tracking-wider
text-slate-400
">

{section.title}

</p>



<div className="
space-y-1
">


{
items.map(
(item)=>{


const Icon =
item.icon;


const active =
pathname === item.href ||
pathname.startsWith(
item.href + "/"
);



return (

<Link

key={item.href}

href={item.href}

className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
active
?
"bg-emerald-600 text-white shadow-sm"
:
"text-slate-600 hover:bg-slate-100"
}`}

>


<Icon className="h-5 w-5"/>


{item.name}


</Link>

)


}

)

}



</div>


</div>


)


}

)

}



</nav>




</aside>


);


}