"use client";

import {
  Bell,
  Search,
  UserCircle,
  Menu,
} from "lucide-react";

import { useState } from "react";
import MobileSidebar from "./mobile-sidebar";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";


export default function DashboardHeader() {

  const [open, setOpen] = useState(false);

  const user = useAuthStore(
    (state)=>state.user
  );

  const logout = useAuthStore(
    (state)=>state.logout
  );

  const router = useRouter();


  function handleLogout(){

    logout();

    router.replace("/login");

  }


  return (

    <>
      <header className="flex h-20 items-center justify-between border-b bg-white px-4 md:px-8">


        {/* Mobile Menu */}

        <button
          onClick={() => setOpen(true)}
          className="rounded-xl p-2 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={24}/>
        </button>



        {/* Search */}

        <div className="hidden w-full max-w-md items-center gap-3 rounded-xl bg-slate-100 px-4 py-3 md:flex">

          <Search
            size={20}
            className="text-slate-400"
          />

          <input
            placeholder="Search..."
            className="w-full bg-transparent text-sm outline-none"
          />

        </div>



        {/* Mobile Logo */}

        <div className="font-bold text-lg lg:hidden">
          VOS
        </div>




        {/* Right */}

        <div className="ml-auto flex items-center gap-3 md:gap-5">


          <button className="relative rounded-xl p-2 hover:bg-slate-100">

            <Bell size={22}/>

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />

          </button>




          <div className="flex items-center gap-3">

            <UserCircle
              size={38}
              className="text-slate-500"
            />


            <div className="hidden md:block">

              <p className="font-semibold text-slate-900">
                {user?.email || "User"}
              </p>

              <p className="text-xs text-slate-500">
                {user?.role || ""}
              </p>


              <button

                onClick={handleLogout}

                className="
                mt-1
                text-xs
                font-medium
                text-red-500
                hover:text-red-700
                "

              >
                Logout
              </button>


            </div>

          </div>


        </div>


      </header>



      <MobileSidebar
        open={open}
        setOpen={setOpen}
      />

    </>

  );

}