import PublicLayout from "@/components/layout/PublicLayout";

import {
  MapPin,
  ArrowRight,
} from "lucide-react";

import ProjectActionButton from "@/features/projects/components/ProjectActionButton";


async function getProjects(){

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/projects/public`,
    {
      cache:"no-store",
    }
  );

  if(!res.ok){
    return [];
  }

  return res.json();

}



export default async function ProjectsPage() {

  const projects = await getProjects();

  return (

    <PublicLayout>


      {/* Hero */}

      <section className="relative bg-emerald-950 py-32">

        <div className="container-main">

          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Our Portfolio
          </span>


          <h1 className="mt-5 text-5xl font-black text-white md:text-7xl">
            Premium Real Estate Projects
          </h1>


          <p className="mt-6 max-w-3xl text-lg leading-8 text-emerald-100/80">
            Explore our thoughtfully planned residential and commercial developments designed for modern lifestyles.
          </p>

        </div>

      </section>




      {/* Projects */}


      <section className="section-padding bg-white">


        <div className="container-main">


          <div className="grid gap-8 lg:grid-cols-3">


            {projects.map((project:any)=>(


              <div
                key={project.name}
                className="luxury-card overflow-hidden"
              >


                <div className="image-hover relative h-[420px]">


                  <img
                    src={
                      project.heroImage
                      ? `${process.env.NEXT_PUBLIC_MEDIA_URL}${project.heroImage}`
                      : "/images/projects/placeholder.jpg"
                    }
                    alt={project.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />


                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"/>



                  <div className="absolute bottom-6 left-6 text-white">


                    <span className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold">
                      {project.projectType}
                    </span>


                    <h2 className="mt-4 text-3xl font-bold">
                      {project.name}
                    </h2>


                    <div className="mt-3 flex items-center gap-2 text-slate-200">

                      <MapPin size={17}/>

                      {project.location}

                    </div>


                  </div>


                </div>



                <div className="p-6">

                  <ProjectActionButton
                    slug={project.slug}
/>

                </div>


              </div>


            ))}


          </div>


        </div>


      </section>


    </PublicLayout>

  );

}