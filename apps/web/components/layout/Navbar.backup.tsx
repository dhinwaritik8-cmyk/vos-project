"use client";

import Link from "next/link";
import {
  ChevronDown,
  Menu,
  UserRound,
  X,
} from "lucide-react";

import { useState } from "react";

interface NavbarProps {
  settings?: any;
}

export default function Navbar({
  settings,
}: NavbarProps) {

  const [open, setOpen] = useState(false);


  const links = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Properties",
      href: "/properties",
    },
    {
      name: "Projects",
      href: "/projects-list",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Blogs",
      href: "/blogs",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ];


  return (
    <header className="absolute top-0 left-0 z-[100] w-full">

      <nav className="mx-auto mt-5 max-w-7xl rounded-2xl border border-white/10 bg-black/70 px-6 py-3 backdrop-blur-xl shadow-xl">

        <div className="flex items-center justify-between">


          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >

            {
              settings?.settings?.logo ? (
                <img
                  src={
                    settings.settings.logo.startsWith("http")
                      ? settings.settings.logo
                      : `${process.env.NEXT_PUBLIC_MEDIA_URL}${settings.settings.logo}`
                  }
                  className="h-12 w-12 rounded-xl object-cover"
                  alt="logo"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-xl font-bold text-white shadow-lg">
                  V
                </div>
              )
            }


            <div className="leading-tight">

              <p className="text-xl font-bold text-white">
                Vasundhara
              </p>

              <p className="text-xs text-slate-300">
                Developers
              </p>

            </div>

          </Link>



          {/* Desktop Menu */}

          <div className="hidden items-center gap-8 lg:flex">

            {links.map((link:any)=> (

              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/90 transition hover:text-emerald-400"
              >
                {link.name}
              </Link>

            ))}


            <button className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20">

              More

              <ChevronDown size={15}/>

            </button>


          </div>



          {/* Login */}

          <Link
            href="/login"
            className="hidden items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 lg:flex"
          >

            <UserRound size={17}/>

            Login

          </Link>



          {/* Mobile */}

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg bg-white/10 p-3 text-white lg:hidden"
          >

            {open ? (
              <X/>
            ) : (
              <Menu/>
            )}

          </button>


        </div>



        {/* Mobile Menu */}

        {open && (

          <div className="mt-5 space-y-4 rounded-xl border border-white/10 bg-black/70 p-5 lg:hidden">

            {links.map((link:any)=>(

              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-white"
              >
                {link.name}
              </Link>

            ))}


            <Link
              href="/login"
              className="block rounded-lg bg-emerald-600 px-4 py-3 text-center text-white"
            >
              Login
            </Link>


          </div>

        )}


      </nav>

    </header>
  );
}