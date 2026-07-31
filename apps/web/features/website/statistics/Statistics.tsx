"use client";

import {
  Building2,
  Home,
  Users,
  MapPinned,
} from "lucide-react";


const statistics = [
  {
    value: "250+",
    label: "Projects Delivered",
    icon: Building2,
  },
  {
    value: "5000+",
    label: "Properties Sold",
    icon: Home,
  },
  {
    value: "12000+",
    label: "Happy Customers",
    icon: Users,
  },
  {
    value: "15+",
    label: "Cities Covered",
    icon: MapPinned,
  },
];


export default function Statistics() {

  return (

    <section className="relative overflow-hidden bg-emerald-950 py-24">


      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900 to-black" />


      <div className="container-main relative z-10">


        <div className="mx-auto max-w-3xl text-center">


          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Our Achievements
          </span>


          <h2 className="mt-5 text-4xl font-bold text-white md:text-5xl">
            Numbers That Reflect Our Trust
          </h2>


          <p className="mt-5 text-lg text-emerald-100/80">
            Years of experience, successful projects and thousands of happy customers.
          </p>


        </div>




        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">


          {statistics.map((item:any)=> {


            const Icon = item.icon;


            return (

              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-xl transition hover:-translate-y-2"
              >


                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20">

                  <Icon
                    size={30}
                    className="text-emerald-300"
                  />

                </div>



                <h3 className="mt-6 text-4xl font-black text-white">
                  {item.value}
                </h3>



                <p className="mt-2 text-emerald-100/80">
                  {item.label}
                </p>


              </div>

            );


          })}


        </div>


      </div>


    </section>

  );
}