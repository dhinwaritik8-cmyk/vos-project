"use client";

import {
  Star,
  Quote,
} from "lucide-react";


interface Testimonial {
  name: string;
  city: string;
  review: string;
  rating: number;
}


interface TestimonialsProps {
  testimonials?: Testimonial[];
}


const defaultTestimonials = [
  {
    name: "Rahul Sharma",
    city: "Jaipur",
    review:
      "Excellent experience from property selection to final documentation. The entire process was smooth and transparent.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    city: "Ajmer",
    review:
      "The team helped us find the perfect home. Professional approach and great customer support.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    city: "Udaipur",
    review:
      "One of the most trusted real estate companies. Highly recommended for investment opportunities.",
    rating: 5,
  },
];



export default function Testimonials({
  testimonials,
}: TestimonialsProps) {


  const data =
    testimonials?.length
      ? testimonials
      : defaultTestimonials;



  return (

    <section className="section-padding bg-slate-50">


      <div className="container-main">



        {/* Heading */}


        <div className="mx-auto max-w-3xl text-center">


          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Client Reviews
          </span>


          <h2 className="mt-5 heading-xl text-slate-900">
            What Our Customers Say
          </h2>


          <p className="mt-6 text-lg text-slate-600">
            Thousands of customers trust us for transparent and reliable real estate solutions.
          </p>


        </div>




        {/* Cards */}


        <div className="mt-16 grid gap-8 lg:grid-cols-3">


          {data.map((item:any)=> (

            <div
              key={item.name}
              className="luxury-card relative p-8"
            >


              <Quote
                className="absolute right-8 top-8 text-emerald-100"
                size={60}
              />



              <div className="flex gap-1">


                {Array.from({
                  length: item.rating,
                }).map((_, index) => (

                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />

                ))}


              </div>




              <p className="mt-8 text-lg leading-8 text-slate-600">
                "{item.review}"
              </p>




              <div className="mt-8 flex items-center gap-4">


                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                  {item.name.charAt(0)}
                </div>



                <div>

                  <h3 className="font-bold text-slate-900">
                    {item.name}
                  </h3>


                  <p className="text-sm text-slate-500">
                    {item.city}
                  </p>


                </div>


              </div>


            </div>

          ))}


        </div>


      </div>


    </section>

  );
}