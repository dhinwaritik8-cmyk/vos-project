import Link from "next/link";

import PublicLayout from "@/components/layout/PublicLayout";
import ProjectLayoutPublicViewer from "@/features/projects/components/ProjectLayoutPublicViewer";

import {
  MapPin,
  CheckCircle2,
  Phone,
  ShieldCheck,
  ImageIcon,
  ExternalLink,
} from "lucide-react";


async function getProject(slug:string){

  console.log("PROJECT SLUG:", slug);

  const url =
    `${process.env.NEXT_PUBLIC_API_URL}/projects/public/${slug}`;

  console.log("PROJECT DETAIL URL:", url);

  const res = await fetch(
    url,
    {
      cache:"no-store",
    }
  );

  console.log(
    "PROJECT DETAIL STATUS:",
    res.status
  );


  if(!res.ok){
    return null;
  }


  return res.json();

}




export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {

  return (
    <ProjectContent params={params} />
  );
}



async function ProjectContent({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {

  const { slug } = await params;


  const project = await getProject(slug);


  const imageUrl =
    project?.heroImage
      ? `${process.env.NEXT_PUBLIC_MEDIA_URL}${project.heroImage}`
      : "/images/projects/placeholder.jpg";


  const media =
    project?.media ?? [];


  const layouts =
    project?.layouts ?? [];


  const amenities =
    project?.amenities ?? [];


  const highlights =
    project?.highlights ?? [];


  const galleryImages = [
    project?.heroImage,
    ...(project?.images || []),
    ...(project?.media?.map((m:any)=>m.url) || [])
  ].filter(Boolean);



  if (!project) {

    return (

      <PublicLayout>

        <section className="section-padding">

          <div className="container-main text-center">

            <h1 className="text-4xl font-bold text-slate-900">
              Project Not Found
            </h1>


            <Link
              href="/projects"
              className="btn-primary mt-8 inline-flex"
            >
              Back To Projects
            </Link>

          </div>

        </section>

      </PublicLayout>

    );

  }



  return (

    <PublicLayout>


      {/* HERO */}

<section className="relative overflow-hidden">

<div className="relative h-[55vh] min-h-[420px]">

<img
src={imageUrl}
alt={project.name}
className="absolute inset-0 h-full w-full object-cover"
/>

<div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"/>


<div className="container-main absolute inset-x-0 bottom-0 pb-14">

<div className="max-w-4xl text-white">


<div className="flex flex-wrap gap-3">

<span className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-bold">
{project.projectType}
</span>


<span className="rounded-full bg-white/20 px-5 py-2 text-sm font-bold backdrop-blur">
{project.projectStatus}
</span>


</div>


<h1 className="mt-6 text-4xl font-black md:text-6xl">
{project.name}
</h1>


<div className="mt-4 flex items-center gap-2 text-lg text-slate-200">

<MapPin size={20}/>

{project.location}

</div>


</div>

</div>


</div>


</section>


{/* STATS */}

<section className="bg-white py-16">

<div className="container-main">

<div className="grid gap-6 md:grid-cols-4">


{[
{
title:"Total Units",
value:layouts.reduce(
(total:number, layout:any)=> total + (layout.plots?.length || 0),
0
),
},
{
title:"Available Units",
value:layouts.reduce(
(total:number, layout:any)=> total + (layout.plots?.filter((p:any)=>p.status==="AVAILABLE").length || 0),
0
),
},
{
title:"Total Area",
value:project.totalArea,
},
{
title:"RERA Status",
value:project.reraApproved ? "Approved" : "Pending",
},
].map((item:any)=>(
<div
key={item.title}
className="
rounded-3xl
border
bg-white
p-8
shadow-sm
transition
hover:-translate-y-1
hover:shadow-xl
"
>

<h3 className="
text-4xl
font-black
text-emerald-700
">
{item.value ?? "-"}
</h3>


<p className="
mt-3
font-semibold
text-slate-500
">
{item.title}
</p>


</div>
))}


</div>

</div>

</section>


{/* CONTENT */}

<section className="section-padding bg-slate-50">

<div className="container-main">


<div className="max-w-4xl">


<h2 className="
text-4xl
font-black
text-slate-900
">
About The Project
</h2>


<p className="
mt-6
text-lg
leading-9
text-slate-600
">
{project.description}
</p>


</div>



{
highlights.length > 0 && (

<div className="mt-12 grid gap-6 md:grid-cols-3">


{highlights.map((item:string)=>(

<div
key={item}
className="
rounded-3xl
bg-white
p-7
shadow-sm
border
transition
hover:-translate-y-1
hover:shadow-xl
"
>

<div className="
flex
h-12
w-12
items-center
justify-center
rounded-2xl
bg-emerald-100
">

<CheckCircle2
className="text-emerald-600"
/>

</div>


<h3 className="
mt-5
font-bold
text-lg
text-slate-900
">
{item}
</h3>


</div>

))}


</div>

)
}


</div>

</section>


{/* AMENITIES */}

      <section className="section-padding bg-white">

        <div className="container-main">

          <h2 className="text-4xl font-black">
            Premium Amenities
          </h2>


          <div className="mt-8 grid gap-5 md:grid-cols-3">

          {amenities.map((item:string)=>(

            <div
            key={item}
            className="
            rounded-3xl
            border
            p-6
            "
            >
              {item}
            </div>

          ))}

          </div>


        </div>

      </section>






      

      {/* DIGITAL LINKS */}

      <section className="section-padding bg-white">

        <div className="container-main flex flex-wrap gap-5">


        {
          project.brochureUrl && (

          <a
          href={project.brochureUrl}
          target="_blank"
          className="btn-primary inline-flex items-center gap-2"
          >

          Brochure
          <ExternalLink size={18}/>

          </a>

          )
        }


        {
          project.virtualTourUrl && (

          <a
          href={project.virtualTourUrl}
          target="_blank"
          className="rounded-xl border px-6 py-3 font-semibold"
          >

          Virtual Tour

          </a>

          )
        }


        </div>

      </section>



      



{/* PROJECT DETAILS */}

<section className="section-padding bg-white">

<div className="container-main">


<h2 className="text-4xl font-black">
Project Details
</h2>



<div className="mt-10 grid gap-6 md:grid-cols-3">


<div
className="
rounded-3xl
border
p-8
shadow-sm
"
>

<ShieldCheck className="text-emerald-600"/>


<h3 className="mt-5 text-xl font-bold">
RERA Approval
</h3>


<p className="mt-3 text-slate-600">

{
project.reraApproved
?
project.reraNumber
:
"Approval Pending"
}

</p>


</div>




<div
className="
rounded-3xl
border
p-8
shadow-sm
"
>


<h3 className="text-xl font-bold">
Developer
</h3>


<p className="mt-3 text-slate-600">
{project.developerName || "-"}
</p>


</div>




<div
className="
rounded-3xl
border
p-8
shadow-sm
"
>


<h3 className="text-xl font-bold">
Project Status
</h3>


<p className="mt-3 text-slate-600">
{project.projectStatus}
</p>


</div>



</div>


</div>

</section>


{/* MEDIA GALLERY */}

<section className="section-padding bg-slate-50">

<div className="container-main">


<h2 className="text-4xl font-black">
Project Gallery
</h2>


<p className="mt-3 text-slate-600">
Explore project images and videos.
</p>



<div className="mt-10 grid gap-6 md:grid-cols-3">


{
media.map((item:any)=>(

<div
key={item.id}
className="
overflow-hidden
rounded-3xl
bg-white
shadow-sm
"
>


{
item.type === "VIDEO" ? (

<video
controls
className="
h-[320px]
w-full
object-cover
"
>

<source
src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.url}`}
/>

</video>


) : (


<img
src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.url}`}
className="
h-[320px]
w-full
object-cover
"
/>


)

}


</div>


))

}


</div>


</div>

</section>


{/* LOCATION */}

<section className="section-padding bg-white">

<div className="container-main">


<div className="grid gap-10 lg:grid-cols-2">


<div>


<h2 className="text-4xl font-black">
Project Location
</h2>


<div className="mt-6 rounded-3xl border bg-slate-50 p-8">


<div className="flex items-start gap-4">

<MapPin className="mt-1 text-emerald-600"/>


<div>

<h3 className="text-xl font-bold">
{project.location}
</h3>


<p className="mt-2 text-slate-600">
{project.city}, {project.state}
</p>


</div>


</div>


</div>


<div className="mt-6 rounded-3xl overflow-hidden border">


<iframe

className="h-[400px] w-full"

loading="lazy"

src={`https://maps.google.com/maps?q=${project.latitude},${project.longitude}&z=15&output=embed`}

>

</iframe>


</div>


</div>



<div className="rounded-3xl bg-emerald-950 p-8 text-white">


<h3 className="text-3xl font-black">
Visit Our Project
</h3>


<p className="mt-4 text-emerald-100">
Experience the location, surroundings and connectivity personally.
</p>


<a
target="_blank"
href={`https://www.google.com/maps/search/?api=1&query=${project.latitude},${project.longitude}`}
className="
mt-8
inline-flex
rounded-xl
bg-white
px-6
py-4
font-bold
text-emerald-900
"
>

Open Google Maps

</a>


</div>


</div>


</div>

</section>


{/* VIRTUAL EXPERIENCE */}

<section className="section-padding bg-slate-950 text-white">

<div className="container-main">


<h2 className="text-4xl font-black">
Virtual Experience
</h2>


<p className="mt-3 text-slate-300">
Explore the project digitally before visiting.
</p>



<div className="mt-10 grid gap-6 md:grid-cols-3">


{
project.walkthroughUrl && (

<a
href={project.walkthroughUrl}
target="_blank"
className="
rounded-3xl
bg-white/10
p-8
backdrop-blur
transition
hover:bg-white/20
"
>

<h3 className="text-2xl font-bold">
3D Walkthrough
</h3>

<p className="mt-3 text-slate-300">
Take a complete virtual tour of the project.
</p>

</a>

)
}



{
project.virtualTourUrl && (

<a
href={project.virtualTourUrl}
target="_blank"
className="
rounded-3xl
bg-white/10
p-8
backdrop-blur
transition
hover:bg-white/20
"
>

<h3 className="text-2xl font-bold">
Virtual Tour
</h3>

<p className="mt-3 text-slate-300">
Experience the property online.
</p>

</a>

)
}



{
project.brochureUrl && (

<a
href={project.brochureUrl}
target="_blank"
className="
rounded-3xl
bg-emerald-600
p-8
transition
hover:bg-emerald-500
"
>

<h3 className="text-2xl font-bold">
Download Brochure
</h3>

<p className="mt-3 text-emerald-100">
Get complete project details.
</p>

</a>

)
}



</div>


</div>

</section>


{/* LAYOUT */}

<section className="section-padding bg-slate-950">

<div className="container-main">


<div className="max-w-4xl text-white">


<h2 className="
text-4xl
font-black
md:text-5xl
">
Choose Your Plot
</h2>


<p className="
mt-4
text-lg
text-slate-300
">
Explore available plots directly from the project layout. 
Select a plot to view details and express your interest.
</p>


</div>



<div className="
mt-12
rounded-[2rem]
bg-white
p-4
shadow-2xl
md:p-8
">


{
layouts.map((layout:any)=>(

<div
key={layout.id}
className="mb-12 last:mb-0"
>


<h3 className="
mb-6
text-2xl
font-black
text-slate-900
">

{layout.name}

</h3>



<ProjectLayoutPublicViewer
layout={layout}
/>



</div>


))
}



</div>



</div>

</section>



{/* MOBILE CTA */}

<div className="
fixed
bottom-0
left-0
right-0
z-50
border-t
bg-white
p-4
shadow-2xl
md:hidden
">

<div className="flex gap-3">


<a
href="tel:+919999999999"
className="
flex-1
rounded-xl
bg-slate-900
py-3
text-center
font-bold
text-white
"
>
Call Now
</a>



<a
href={`https://wa.me/?text=Interested%20in%20${project.name}`}
target="_blank"
className="
flex-1
rounded-xl
bg-emerald-600
py-3
text-center
font-bold
text-white
"
>
WhatsApp
</a>


</div>

</div>


{/* FOOTER */}

<footer className="
bg-slate-950
text-white
py-16
">

<div className="container-main grid gap-10 md:grid-cols-4">


<div>

<h3 className="
text-3xl
font-black
">
VOS
</h3>

<p className="
mt-4
text-slate-400
leading-7
">
Premium real estate solutions designed for modern living.
</p>

</div>



<div>

<h4 className="font-bold text-lg">
Quick Links
</h4>

<div className="
mt-4
space-y-3
text-slate-400
">

<Link href="/projects">
Projects
</Link>

<br/>

<Link href="/contact">
Contact
</Link>

<br/>

<Link href="/login">
Login
</Link>

</div>

</div>




<div>

<h4 className="font-bold text-lg">
Contact
</h4>

<p className="mt-4 text-slate-400">
Phone: +91 99999 99999
</p>

<p className="mt-2 text-slate-400">
Email: info@example.com
</p>

</div>




<div>

<h4 className="font-bold text-lg">
Office
</h4>

<p className="
mt-4
text-slate-400
leading-7
">
Your office address here
</p>

</div>



</div>



<div className="
container-main
mt-12
border-t
border-white/10
pt-6
text-center
text-sm
text-slate-500
">

© {new Date().getFullYear()} VOS. All rights reserved.

</div>


</footer>

</PublicLayout>

  );
}