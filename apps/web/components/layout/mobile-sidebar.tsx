"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

import {
  HomeIcon,
  BuildingOfficeIcon,
  BuildingStorefrontIcon,
  UsersIcon,
  UserGroupIcon,
  PhotoIcon,
  StarIcon,
  Cog6ToothIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";


const menu = [

{
name:"Dashboard",
href:"/employee-dashboard",
icon:HomeIcon,
roles:["SUPER_ADMIN","EMPLOYEE","CUSTOMER"],
},

{
name:"Projects",
href:"/projects",
icon:BuildingOfficeIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Lead Dashboard",
href:"/lead-dashboard",
icon:UsersIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Leads",
href:"/leads",

href:"/enquiries",
icon:UserGroupIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Bookings",
href:"/bookings",
icon:BuildingStorefrontIcon,
roles:["SUPER_ADMIN","EMPLOYEE"],
},

{
name:"Customers",
href:"/customers",
icon:UserGroupIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Media",
href:"/media",
icon:PhotoIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Reviews",
href:"/reviews",
icon:StarIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Users",
href:"/users",
icon:UsersIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Roles",
href:"/roles",
icon:ShieldCheckIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Settings",
href:"/settings",
icon:Cog6ToothIcon,
roles:["SUPER_ADMIN"],
},

{
name:"Profile",
href:"/profile",
icon:UserGroupIcon,
roles:["SUPER_ADMIN","EMPLOYEE","CUSTOMER"],
},

];


export default function MobileSidebar({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {

  const pathname = usePathname();

const user = useAuthStore(
(state)=>state.user
);

const role = user?.role;


  return (

    <>

      {open && (

        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />

      )}



      <aside
        className={`
          fixed
          left-0
          top-0
          z-50
          h-screen
          w-72
          bg-white
          shadow-xl
          transition-transform
          duration-300
          lg:hidden
          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >


        <div className="flex items-center justify-between border-b p-6">

          <div>

            <h1 className="text-2xl font-bold">
              VOS
            </h1>

            <p className="text-sm text-slate-500">
              Vasundhara OS
            </p>

          </div>


          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={22}/>
          </button>


        </div>



        <nav className="space-y-2 p-4">

          {menu.filter((item:any)=>item.roles?.includes(role || "")).map((item:any)=>{

            const Icon = item.icon;

            const active =
              pathname === item.href;


            return (

              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  ${
                    active
                    ? "bg-black text-white"
                    : "hover:bg-slate-100"
                  }
                `}
              >

                <Icon className="h-5 w-5"/>

                {item.name}

              </Link>

            );

          })}

        </nav>


      </aside>


    </>

  );

}