"use client";

import {
  ArrowLeft,
  Building2,
  MapPin,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import ProjectMediaUpload from "@/features/projects/components/ProjectMediaUpload";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  useProjectMedia,
} from "@/features/projects/hooks/use-project-media";
import ProjectBookings from "@/features/bookings/components/ProjectBookings";
import {
  useProject,
} from "@/features/projects/hooks/use-project";
import ProjectInventory from "@/features/projects/components/ProjectInventory";
import ProjectLayoutViewer from "@/features/projects/components/ProjectLayoutViewer";
import { useEffect, useState } from "react";
import ProjectLayoutEditor from "@/features/projects/components/ProjectLayoutEditor";



export default function ProjectDetailsPage(){


  const params =
    useParams();


  const id =
    params.id as string;
    console.log("PROJECT PAGE ID:", id);
    const [layoutName,setLayoutName] = useState("");

const [layoutFile,setLayoutFile] = useState<File|null>(null);

const [layout,setLayout] =
useState<any>(null);
const [editingPlot,setEditingPlot] =
useState<any>(null);
const {
  data: media,
} = useProjectMedia(id);


  const {
    data: project,
    isLoading,
    isError,
  } = useProject(id);

useEffect(()=>{

async function loadLayout(){

const token =
localStorage.getItem("auth-storage");


const auth =
token ? JSON.parse(token) : null;


console.log("AUTH STORAGE", auth);


const url =
`${process.env.NEXT_PUBLIC_API_URL}/project-layouts/project/${id}/full`;

console.log("LAYOUT API URL:", url);


const res =
await fetch(
url,
{
headers:{
Authorization:
`Bearer ${auth?.state?.accessToken}`
}
}
);

console.log("STATUS", res.status);


const text =
await res.text();


console.log("RAW RESPONSE", text);


if(text){

const data =
JSON.parse(text);

setLayout(
  Array.isArray(data)
  ? data[0]
  : data
);

}


}


loadLayout();


},[id]);


  async function createLayout(){

  if(!layoutFile || !layoutName)
    return;


  const form =
    new FormData();


  form.append(
    "map",
    layoutFile
  );


  form.append(
    "name",
    layoutName
  );


  const token =
localStorage.getItem("auth-storage");


const auth =
token ? JSON.parse(token) : null;


const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/project-layouts/${id}`,
    {
      method:"POST",
      headers:{
        Authorization:
        `Bearer ${auth?.state?.accessToken}`
      },
      body:form,
    }
  );


console.log(
  "CREATE LAYOUT STATUS:",
  res.status
);


console.log(
  "CREATE LAYOUT RESPONSE:",
  await res.text()
);


  window.location.reload();

}



if(isLoading){

    


return (

      <div className="p-8">
        Loading project...
      </div>

    );

  }




  if(isError || !project){

    return (

      <div className="p-8 text-red-500">

        Project not found

      </div>

    );

  }




  return (

    <div className="space-y-8">


      {/* BACK */}

      <Link

        href="/projects"

        className="
          flex
          items-center
          gap-2
          text-slate-600
        "

      >

        <ArrowLeft size={18}/>

        Back to Projects

      </Link>





      {/* HEADER */}


      <div className="
        rounded-3xl
        bg-white
        border
        p-8
      ">


        <div className="
          flex
          flex-col
          gap-5
          md:flex-row
          md:items-center
        ">


          <div className="
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-3xl
            bg-emerald-100
          ">

            <Building2
              size={40}
              className="text-emerald-600"
            />

          </div>



          <div>


            <h1 className="
              text-4xl
              font-black
            ">

              {project.name}

            </h1>


            <p className="text-slate-500 mt-2">

              {project.developerName}

            </p>


          </div>


        </div>


      </div>






      {/* INFO GRID */}


      <div className="
        grid
        gap-5
        md:grid-cols-3
      ">



        <InfoCard
          title="Location"
          value={project.location}
        />


        <InfoCard
          title="Units"
          value={`${project.availableUnits}/${project.totalUnits}`}
        />


        <InfoCard
          title="Status"
          value={project.projectStatus}
        />


        <InfoCard
          title="Type"
          value={project.projectType}
        />


        <InfoCard
          title="Price Range"
          value={
            `₹${project.priceRangeMin} - ₹${project.priceRangeMax}`
          }
        />


        <InfoCard
          title="RERA"
          value={
            project.reraApproved
            ?
            "Approved"
            :
            "Not Approved"
          }
        />


      </div>






      {/* DESCRIPTION */}


      <section className="
        rounded-3xl
        border
        bg-white
        p-8
      ">


        <h2 className="text-2xl font-black mb-4">

          About Project

        </h2>


        <p className="text-slate-600 leading-7">

          {project.description}

        </p>


      </section>







      {/* AMENITIES */}


      <section className="
        rounded-3xl
        border
        bg-white
        p-8
      ">


        <h2 className="text-2xl font-black mb-5">

          Amenities

        </h2>


        <div className="
          flex
          flex-wrap
          gap-3
        ">


        {
          project.amenities?.map(
            (item:string)=>(

              <span
                key={item}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  bg-emerald-100
                  px-4
                  py-2
                  text-sm
                "
              >

                <CheckCircle2 size={15}/>

                {item}

              </span>

            )
          )
        }


        </div>


      </section>






      {/* MEDIA */}


      {
        project.walkthroughUrl &&

        <section className="
          rounded-3xl
          border
          bg-white
          p-8
        ">


          <h2 className="
            text-2xl
            font-black
            mb-4
          ">

            Walkthrough

          </h2>



          <a

            href={project.walkthroughUrl}

            target="_blank"

            className="
              flex
              items-center
              gap-2
              text-emerald-600
            "

          >

            <PlayCircle/>

            Open Video

          </a>


        </section>

      }
{/* MEDIA SECTION */}

<section className="
rounded-3xl
border
bg-white
p-8
space-y-6
">


<h2 className="
text-2xl
font-black
">
Project Media
</h2>



{/* IMAGES */}

{
media?.images?.length > 0 && (

<div>

<h3 className="font-bold mb-3">
Images
</h3>


<div className="
grid
grid-cols-2
md:grid-cols-4
gap-4
">

{
media.images.map(
(item:any)=>(

<img

key={item.id}

src={item.url}

className="
h-40
w-full
rounded-xl
object-cover
"

/>

)
)
}

</div>

</div>

)

}





{/* VIDEOS */}

{
media?.videos?.length > 0 && (

<div>

<h3 className="font-bold mb-3">
Videos
</h3>


{
media.videos.map(
(item:any)=>(

<a

key={item.id}

href={item.url}

target="_blank"

className="
block
text-emerald-600
font-semibold
"

>

🎥 Open Video

</a>

)
)

}


</div>

)

}





{/* VIRTUAL TOUR */}

{
media?.virtualTours?.length > 0 && (

<div>

<h3 className="font-bold mb-3">
Virtual Tour
</h3>


{
media.virtualTours.map(
(item:any)=>(

<a

key={item.id}

href={item.url}

target="_blank"

className="
text-emerald-600
font-semibold
"

>

🏠 Open Virtual Tour

</a>

)
)

}


</div>

)

}





{/* FLOOR PLANS */}

{
media?.models3D?.length > 0 && (

<div>

<h3 className="font-bold mb-3">
Floor Plans
</h3>


{
media.models3D.map(
(item:any)=>(

<a

key={item.id}

href={item.url}

target="_blank"

className="
text-emerald-600
font-semibold
"

>

📐 View Floor Plan

</a>

)
)

}


</div>

)

}


</section>
<ProjectMediaUpload

  projectId={id}

  onUploaded={()=>{
    window.location.reload();
  }}

/>

{
!layout && (

<section className="
rounded-3xl
border
bg-white
p-8
space-y-5
">

<h2 className="text-2xl font-black">
Project Layout
</h2>


<p className="text-slate-500">
Upload layout image to start drawing plots.
</p>


<input
type="text"
placeholder="Layout Name"
className="w-full rounded-xl border p-3"
value={layoutName}
onChange={(e)=>setLayoutName(e.target.value)}
/>


<input
type="file"
accept="image/*"
onChange={(e)=>
 setLayoutFile(
   e.target.files?.[0] || null
 )
}
/>


<button
onClick={createLayout}
className="
rounded-xl
bg-black
px-6
py-3
text-white
"
>
Create Layout
</button>


</section>

)
}


{
layout && (

<section className="
rounded-3xl
border
bg-white
p-8
space-y-8
">

<h2 className="
text-2xl
font-black
mb-5
">
Layout
</h2>



<ProjectLayoutViewer

layout={layout}

onEditPlot={(plot)=>{

setEditingPlot(plot);

}}


onDeleted={()=>{

window.location.reload();

}}

/>





<ProjectLayoutEditor

layout={layout}

projectId={id}

editingPlot={editingPlot}


onSaved={()=>{

window.location.reload();

}}

/>



</section>

)
}
<ProjectInventory

 projectId={id}

/>
<ProjectBookings
  projectId={id}
/>
    </div>

  );

}





function InfoCard({
  title,
  value,
}:{
  title:string;
  value:any;
}){


return (

<div className="
 rounded-2xl
 border
 bg-white
 p-5
">

<p className="text-sm text-slate-500">

{title}

</p>


<p className="
 mt-2
 font-bold
">

{value || "-"}

</p>


</div>

);


}