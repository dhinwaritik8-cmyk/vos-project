"use client";

import Image from "next/image";
import Link from "next/link";

import PublicLayout from "@/components/layout/PublicLayout";

import {
  ArrowRight,
  BedDouble,
  MapPin,
  Ruler,
} from "lucide-react";


const properties = [
  {
    slug: "luxury-villa-jaipur",
    title: "Luxury Villa",
    location: "Jaipur, Rajasthan",
    type: "Villa",
    price: "₹1.25 Cr",
    area: "2500 Sq Ft",
    details: "4 Bedrooms",
    image: "/images/properties/property-1.jpg",
  },

  {
    slug: "premium-residential-plot",
    title: "Premium Residential Plot",
    location: "Ajmer Road, Jaipur",
    type: "Plot",
    price: "₹75 Lakh",
    area: "1800 Sq Ft",
    details: "Residential",
    image: "/images/properties/property-2.jpg",
  },

  {
    slug: "commercial-space-jaipur",
    title: "Commercial Space",
    location: "Jaipur Highway",
    type: "Commercial",
    price: "₹2.5 Cr",
    area: "3200 Sq Ft",
    details: "Office Space",
    image: "/images/properties/property-3.jpg",
  },
];


export default function PropertiesPage() {

  return (

    <PublicLayout>


      {/* Hero */}

      <section className="bg-emerald-950 py-32">

        <div className="container-main">


          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Properties
          </span>


          <h1 className="mt-5 text-5xl font-black text-white md:text-7xl">
            Find Your Perfect Property
          </h1>


          <p className="mt-6 max-w-3xl text-lg leading-8 text-emerald-100/80">
            Explore premium residential and commercial properties available for your dream home and investment.
          </p>


        </div>

      </section>




      {/* Properties */}

      <section className="section-padding bg-slate-50">


        <div className="container-main">


          <div className="grid gap-8 lg:grid-cols-3">


            {properties.map((property:any)=>(


              <Link
                key={property.slug}
                href={`/properties/${property.slug}`}
                className="luxury-card overflow-hidden"
              >


                <div className="image-hover relative h-72">


                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover"
                  />


                  <div className="absolute left-5 top-5 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
                    {property.price}
                  </div>


                </div>




                <div className="p-7">


                  <h2 className="text-2xl font-bold text-slate-900">
                    {property.title}
                  </h2>



                  <div className="mt-3 flex items-center gap-2 text-slate-500">

                    <MapPin size={17}/>

                    {property.location}

                  </div>




                  <div className="mt-6 flex flex-wrap gap-5 border-t pt-5 text-sm text-slate-600">


                    <div className="flex items-center gap-2">

                      <Ruler
                        size={17}
                        className="text-emerald-600"
                      />

                      {property.area}

                    </div>



                    <div className="flex items-center gap-2">

                      <BedDouble
                        size={17}
                        className="text-emerald-600"
                      />

                      {property.details}

                    </div>


                  </div>



                  <div className="mt-6 flex items-center gap-2 font-semibold text-emerald-600">

                    View Details

                    <ArrowRight size={17}/>

                  </div>


                </div>


              </Link>


            ))}


          </div>


        </div>


      </section>


    </PublicLayout>

  );
}