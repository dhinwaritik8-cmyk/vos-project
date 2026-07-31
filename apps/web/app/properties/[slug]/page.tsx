"use client";

import Image from "next/image";
import Link from "next/link";

import PublicLayout from "@/components/layout/PublicLayout";

import {
  MapPin,
  CheckCircle2,
  Phone,
  Ruler,
  BedDouble,
} from "lucide-react";


const properties = {
  "luxury-villa-jaipur": {
    title: "Luxury Villa",
    location: "Jaipur, Rajasthan",
    type: "Villa",
    price: "₹1.25 Cr",
    image: "/images/properties/property-1.jpg",

    description:
      "A premium luxury villa designed with modern architecture, spacious interiors and a comfortable lifestyle experience.",

    features: [
      "Prime Location",
      "Premium Construction",
      "Modern Amenities",
      "Secure Community",
    ],

    area: "2500 Sq Ft",
    rooms: "4 Bedrooms",
  },


  "premium-residential-plot": {
    title: "Premium Residential Plot",
    location: "Ajmer Road, Jaipur",
    type: "Residential Plot",
    price: "₹75 Lakh",
    image: "/images/properties/property-2.jpg",

    description:
      "A well-planned residential plot opportunity in a fast-growing location with excellent future appreciation potential.",

    features: [
      "Clear Documentation",
      "Excellent Connectivity",
      "Growing Location",
      "Investment Friendly",
    ],

    area: "1800 Sq Ft",
    rooms: "Residential",
  },


  "commercial-space-jaipur": {
    title: "Commercial Space",
    location: "Jaipur Highway",
    type: "Commercial",
    price: "₹2.5 Cr",
    image: "/images/properties/property-3.jpg",

    description:
      "Strategically located commercial space suitable for businesses and investors looking for growth opportunities.",

    features: [
      "Prime Commercial Location",
      "High Visibility",
      "Modern Facilities",
      "Great Investment",
    ],

    area: "3200 Sq Ft",
    rooms: "Office Space",
  },
};



export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {

  return (
    <PropertyContent params={params} />
  );
}



async function PropertyContent({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {


  const { slug } = await params;


  const property =
    properties[
      slug as keyof typeof properties
    ];



  if (!property) {

    return (

      <PublicLayout>

        <section className="section-padding">

          <div className="container-main text-center">

            <h1 className="text-4xl font-bold text-slate-900">
              Property Not Found
            </h1>


            <Link
              href="/properties"
              className="btn-primary mt-8 inline-flex"
            >
              Back To Properties
            </Link>


          </div>

        </section>

      </PublicLayout>

    );

  }



  return (

    <PublicLayout>


      {/* Hero */}

      <section className="relative h-[70vh]">


        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover"
        />


        <div className="absolute inset-0 bg-black/60"/>



        <div className="container-main relative z-10 flex h-full items-end pb-20">


          <div className="text-white">


            <span className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold">
              {property.type}
            </span>


            <h1 className="mt-6 text-5xl font-black md:text-7xl">
              {property.title}
            </h1>



            <div className="mt-4 flex items-center gap-2 text-lg text-slate-200">

              <MapPin/>

              {property.location}

            </div>


          </div>


        </div>


      </section>




      {/* Content */}


      <section className="section-padding bg-white">


        <div className="container-main grid gap-12 lg:grid-cols-3">



          <div className="lg:col-span-2">


            <div className="flex flex-wrap gap-5">


              <div className="rounded-2xl bg-slate-50 p-5">

                <p className="text-sm text-slate-500">
                  Price
                </p>

                <p className="mt-1 text-2xl font-bold text-emerald-600">
                  {property.price}
                </p>

              </div>



              <div className="rounded-2xl bg-slate-50 p-5">

                <Ruler className="text-emerald-600"/>

                <p className="mt-2 font-semibold">
                  {property.area}
                </p>

              </div>



              <div className="rounded-2xl bg-slate-50 p-5">

                <BedDouble className="text-emerald-600"/>

                <p className="mt-2 font-semibold">
                  {property.rooms}
                </p>

              </div>


            </div>



            <h2 className="mt-12 text-4xl font-bold text-slate-900">
              About This Property
            </h2>


            <p className="mt-6 text-lg leading-8 text-slate-600">
              {property.description}
            </p>




            <div className="mt-10 grid gap-5 sm:grid-cols-2">


              {property.features.map((feature:any)=>(

                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-2xl bg-slate-50 p-5"
                >

                  <CheckCircle2 className="text-emerald-600"/>

                  {feature}

                </div>

              ))}


            </div>


          </div>




          {/* Contact Card */}


          <div className="luxury-card h-fit p-8">


            <h3 className="text-2xl font-bold text-slate-900">
              Interested In This Property?
            </h3>


            <p className="mt-4 text-slate-600">
              Contact our experts for price details and site visit.
            </p>



            <Link
              href="/contact"
              className="btn-primary mt-8 flex w-full"
            >

              <Phone size={18}/>

              Contact Us

            </Link>


          </div>


        </div>


      </section>


    </PublicLayout>

  );

}