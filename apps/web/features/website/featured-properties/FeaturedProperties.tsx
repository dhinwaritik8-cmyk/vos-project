"use client";

import Image from "next/image";
import Link from "next/link";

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

    price: "₹1.25 Cr",

    area: "2500 Sq Ft",

    details: "4 Beds",

    image:
      "/images/properties/property-1.jpg",
  },


  {
    slug: "premium-residential-plot",

    title: "Premium Residential Plot",

    location: "Ajmer Road, Jaipur",

    price: "₹75 Lakh",

    area: "1800 Sq Ft",

    details: "Residential",

    image:
      "/images/properties/property-2.jpg",
  },


  {
    slug: "commercial-space-jaipur",

    title: "Commercial Space",

    location: "Jaipur Highway",

    price: "₹2.5 Cr",

    area: "3200 Sq Ft",

    details: "Office",

    image:
      "/images/properties/property-3.jpg",
  },
];



export default function FeaturedProperties() {


  return (

    <section className="section-padding bg-slate-50">


      <div className="container-main">


        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">


          <div>

            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Featured Properties
            </span>


            <h2 className="mt-5 heading-xl text-slate-900">
              Find A Property That Matches Your Lifestyle
            </h2>


            <p className="mt-6 max-w-3xl text-lg text-slate-600">
              Discover premium homes, plots and commercial spaces selected for comfort, growth and investment.
            </p>


          </div>



          <Link
            href="/properties"
            className="btn-primary"
          >

            View All Properties

            <ArrowRight size={18}/>

          </Link>


        </div>





        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">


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


                <h3 className="text-2xl font-bold text-slate-900">
                  {property.title}
                </h3>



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

  );

}