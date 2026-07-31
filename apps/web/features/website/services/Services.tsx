"use client";

import {
  Building2,
  Landmark,
  KeyRound,
  Home,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";


interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}


interface ServicesProps {
  services?: ServiceItem[];
}


const defaultServices = [
  {
    title: "Residential Properties",
    description:
      "Premium homes, villas and residential plots designed for comfortable modern living.",
    icon: "home",
  },
  {
    title: "Commercial Spaces",
    description:
      "Strategic commercial properties built for business growth and investment.",
    icon: "building",
  },
  {
    title: "Real Estate Investment",
    description:
      "Expert guidance to help you identify profitable real estate opportunities.",
    icon: "landmark",
  },
  {
    title: "Property Assistance",
    description:
      "Complete support including documentation, verification and ownership guidance.",
    icon: "key",
  },
];


const iconMap = {
  home: Home,
  building: Building2,
  landmark: Landmark,
  key: KeyRound,
};



export default function Services({
  services,
}: ServicesProps) {


  const data =
    services?.length
      ? services
      : defaultServices;



  return (

    <section className="section-padding bg-slate-50">


      <div className="container-main">



        {/* Heading */}


        <div className="mx-auto max-w-3xl text-center">


          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Our Services
          </span>


          <h2 className="mt-5 heading-xl text-slate-900">
            Complete Real Estate Solutions Under One Roof
          </h2>


          <p className="mt-6 text-lg leading-8 text-slate-600">
            From finding your dream property to managing your investment,
            we provide complete real estate solutions with transparency.
          </p>


        </div>




        {/* Cards */}


        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">


          {data.map((service:any)=> {


            const Icon =
              iconMap[
                service.icon as keyof typeof iconMap
              ] ?? Home;



            return (

              <div
                key={service.title}
                className="group luxury-card p-8"
              >



                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 transition group-hover:bg-emerald-600">


                  <Icon
                    size={30}
                    className="text-emerald-600 transition group-hover:text-white"
                  />


                </div>




                <h3 className="mt-7 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>



                <p className="mt-4 leading-7 text-slate-600">
                  {service.description}
                </p>




                <Link
                  href="/services"
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-600"
                >

                  Explore

                  <ArrowRight
                    size={17}
                  />

                </Link>



              </div>

            );


          })}



        </div>



      </div>


    </section>

  );
}