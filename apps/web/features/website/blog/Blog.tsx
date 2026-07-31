"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  CalendarDays,
} from "lucide-react";


const blogs = [
  {
    title: "Why Investing In Real Estate Is A Smart Decision",
    date: "July 2026",
    image: "/images/blog/blog-1.jpg",
  },
  {
    title: "Things To Check Before Buying A Property",
    date: "July 2026",
    image: "/images/blog/blog-2.jpg",
  },
  {
    title: "How To Choose The Right Location For Investment",
    date: "June 2026",
    image: "/images/blog/blog-3.jpg",
  },
];


export default function Blog() {

  return (

    <section className="section-padding bg-slate-50">


      <div className="container-main">


        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">


          <div>

            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Latest Insights
            </span>


            <h2 className="mt-5 heading-xl text-slate-900">
              Real Estate News & Articles
            </h2>


            <p className="mt-6 max-w-3xl text-lg text-slate-600">
              Stay updated with property trends, investment tips and real estate guidance.
            </p>


          </div>



          <Link
            href="/blogs"
            className="btn-primary"
          >

            View All Blogs

            <ArrowRight size={18}/>

          </Link>


        </div>




        <div className="mt-16 grid gap-8 lg:grid-cols-3">


          {blogs.map((blog:any)=> (


            <article
              key={blog.title}
              className="luxury-card overflow-hidden"
            >


              <div className="image-hover relative h-64">


                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />


              </div>



              <div className="p-7">


                <div className="flex items-center gap-2 text-sm text-emerald-600">

                  <CalendarDays size={16}/>

                  {blog.date}

                </div>



                <h3 className="mt-5 text-2xl font-bold text-slate-900">

                  {blog.title}

                </h3>



                <Link
                  href="/blogs"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-600"
                >

                  Read More

                  <ArrowRight size={17}/>

                </Link>


              </div>


            </article>


          ))}


        </div>


      </div>


    </section>

  );
}