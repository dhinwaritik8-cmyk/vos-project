"use client";

// import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import {
  ArrowRight,
  MapPin,
} from "lucide-react";





export default function FeaturedProjects() {

  const {
    data: projects = [],
  } = useQuery({
    queryKey:["featured-projects", Date.now()],
    queryFn: async()=>{

      const url =
        `${process.env.NEXT_PUBLIC_API_URL}/projects/public`;

      console.log("PROJECT PUBLIC URL:", url);

      const res = await fetch(url);

      console.log("PROJECT API STATUS:", res.status);

      const data = await res.json();

      console.log("PROJECT API STATUS:", res.status);
      console.log("PROJECT API RESPONSE:", data);
      console.log("IS ARRAY:", Array.isArray(data));

      if (!Array.isArray(data)) {
        console.log("DATA.PROJECTS:", data?.projects);
        console.log("DATA.DATA:", data?.data);
      }

      return Array.isArray(data)
        ? data
        : data.projects || data.data || [];

    }
  });

  console.log("PROJECTS:", projects);

  return (

    <section className="section-padding bg-white">

      <div className="container-main">


        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">


          <div>

            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Featured Projects
            </span>


            <h2 className="mt-5 heading-xl text-slate-900">
              Premium Projects Built For Future Living
            </h2>


            <p className="mt-6 max-w-3xl text-lg text-slate-600">
              Explore our residential and commercial developments designed for modern lifestyles and long-term value.
            </p>

          </div>


          <Link
            href="/projects-list"
            className="btn-primary"
          >

            View All Projects

            <ArrowRight size={18}/>

          </Link>


        </div>



        <div className="mt-16 grid gap-8 lg:grid-cols-3">


          {projects.map((project:any)=>(


            <Link
              key={project.slug}
              href={`/projects-list/${project.slug}`}
              className="luxury-card overflow-hidden"
            >


              <div className="image-hover relative h-[420px]">


                <img
                  src={
                    project.heroImage
                    ? (
                        project.heroImage.startsWith("http")
                        ? project.heroImage
                        : `${process.env.NEXT_PUBLIC_MEDIA_URL}${project.heroImage}`
                      )
                    : "/images/projects/placeholder.jpg"
                  }
                  alt={project.name}
                  onError={(e)=>{
                    console.log("IMAGE FAILED:", e.currentTarget.src);
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                />


                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"/>



                <div className="absolute bottom-7 left-7 text-white">


                  <span className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold">
                    {project.projectType}
                  </span>


                  <h3 className="mt-4 text-3xl font-bold">
                    {project.name}
                  </h3>


                  <div className="mt-3 flex items-center gap-2 text-slate-200">

                    <MapPin size={17}/>

                    {project.location}

                  </div>


                </div>


              </div>


            </Link>


          ))}


        </div>


      </div>


    </section>

  );
}