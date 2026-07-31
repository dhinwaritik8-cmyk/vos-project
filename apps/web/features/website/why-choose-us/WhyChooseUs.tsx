"use client";

import {
  ShieldCheck,
  BadgeCheck,
  Clock3,
  Handshake,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";


interface WhyChooseItem {
  title: string;
  icon: string;
  description?: string;
}


interface WhyChooseUsProps {
  items?: WhyChooseItem[];
}


const defaultItems = [
  {
    title: "Verified Properties",
    description:
      "Every property goes through proper verification before reaching our customers.",
    icon: "shield",
  },
  {
    title: "Trusted Developers",
    description:
      "We work with reliable partners and maintain quality standards.",
    icon: "badge",
  },
  {
    title: "On-Time Delivery",
    description:
      "Committed to timely completion and transparent communication.",
    icon: "clock",
  },
  {
    title: "Complete Transparency",
    description:
      "Clear documentation and honest guidance at every step.",
    icon: "handshake",
  },
];


const iconMap = {
  shield: ShieldCheck,
  badge: BadgeCheck,
  clock: Clock3,
  handshake: Handshake,
};



export default function WhyChooseUs({
  items,
}: WhyChooseUsProps) {


  const data =
    items?.length
      ? items
      : defaultItems;



  return (

    <section className="section-padding bg-white">


      <div className="container-main">



        <div className="grid items-center gap-14 lg:grid-cols-2">



          {/* Left Content */}


          <div>


            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Why Choose Us
            </span>


            <h2 className="mt-5 heading-xl text-slate-900">
              Building Trust Through Quality Real Estate
            </h2>


            <p className="mt-6 text-lg leading-8 text-slate-600">
              We combine experience, transparency and customer-first
              service to create valuable real estate experiences.
            </p>



            <Link
              href="/about"
              className="btn-primary mt-10"
            >

              Know More

              <ArrowRight size={18}/>

            </Link>


          </div>




          {/* Cards */}


          <div className="grid gap-6 sm:grid-cols-2">


            {data.map((item:any)=> {


              const Icon =
                iconMap[
                  item.icon as keyof typeof iconMap
                ] ?? ShieldCheck;



              return (

                <div
                  key={item.title}
                  className="luxury-card p-7"
                >


                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">

                    <Icon
                      size={28}
                      className="text-emerald-600"
                    />

                  </div>



                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>



                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>


                </div>

              );


            })}


          </div>



        </div>


      </div>


    </section>

  );
}