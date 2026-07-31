"use client";

import { useState } from "react";
import { X, ArrowRight } from "lucide-react";

import { useCreateProject } from "../hooks/use-create-project";
import { uploadMedia } from "@/features/media/api/media.api";
import MediaLibrary from "@/features/media/components/MediaLibrary";


export default function ProjectWizard({
  open,
  onClose,
}: {
  open:boolean;
  onClose:()=>void;
}) {


  const createProject = useCreateProject();


  const [step,setStep] = useState(1);

  const [showMedia,setShowMedia] = useState(false);

  type ProjectForm = {
    name: string;
    shortDescription: string;
    description: string;
    developerName: string;
    projectType: string;
    projectStatus: string;
    location: string;
    city: string;
    state: string;
    latitude: string;
    longitude: string;
    totalUnits: string;
    availableUnits: string;
    totalArea: string;
    priceRangeMin: string;
    priceRangeMax: string;
    reraNumber: string;
    reraApproved: boolean;
    launchDate: string;
    completionDate: string;
    amenities: string[];
    highlights: string[];
    heroImage: string;
    images: string[];
    walkthroughUrl: string;
    virtualTourUrl: string;
   brochureUrl: string;

seoTitle: string;
seoDescription: string;

isFeatured: boolean;
isPublished: boolean;
  };

  const [form,setForm] = useState<ProjectForm>({

    name:"",
    shortDescription:"",
    description:"",
    developerName:"",

    projectType:"RESIDENTIAL",
    projectStatus:"ACTIVE",

    location:"",
    city:"",
    state:"",
    latitude:"",
    longitude:"",
    totalUnits:"",
    availableUnits:"",
    totalArea:"",

    priceRangeMin:"",
    priceRangeMax:"",

    reraNumber:"",
    reraApproved:false,

  launchDate:"",
  completionDate:"",
  amenities: [],
highlights: [],
heroImage:"",
images:[],
walkthroughUrl:"",
virtualTourUrl:"",
brochureUrl:"",

seoTitle:"",
seoDescription:"",

isFeatured:false,
isPublished:false,
});



  function update(
    key:string,
    value:string
  ){

    setForm(prev=>({
      ...prev,
      [key]:value,
    }));

  }

function toggleArray(
  key:string,
  value:string
){

  setForm(prev=>{

    const current =
  ((prev as any)[key] || []) as string[];


    return {

      ...prev,

      [key]:
        current.includes(value)
        ?
        current.filter(
          item=>item!==value
        )
        :
        [
          ...current,
          value
        ]

    };

  });

}
 function addImage(){

  setForm(prev=>({
    ...prev,
    images:[
      ...prev.images,
      ""
    ]
  }));

}


function updateImage(
 index:number,
 value:string
){

 setForm(prev=>({

   ...prev,

   images:
   prev.images.map(
    (img,i)=>
      i===index ? value : img
   )

 }));

}

 
  async function uploadHero(
    file:File
  ){

    console.log("UPLOAD STARTED:", file);

    const formData = new FormData();

    formData.append(
      "file",
      file
    );

    formData.append(
      "type",
      "IMAGE"
    );

    formData.append(
      "category",
      "PROJECT_COVER"
    );


    try {

      const res:any =
        await uploadMedia(formData);

      console.log("MEDIA UPLOAD RESPONSE:", res);


      setForm(prev=>({
        ...prev,
        heroImage:
          res?.url ||
          res?.path ||
          res?.fileUrl ||
          res?.data?.url ||
          ""
      }));

    }
    catch(error){

      console.log("UPLOAD ERROR:", error);

    }

  }

function submit(){

  console.log("PROJECT FORM BEFORE SUBMIT:", form);

  createProject.mutate(
    {
      ...form,

      totalUnits:
        Number(form.totalUnits),

      availableUnits:
        Number(form.availableUnits),

      totalArea:
        Number(form.totalArea),

      priceRangeMin:
        Number(form.priceRangeMin),

      priceRangeMax:
        Number(form.priceRangeMax),

      latitude:
  form.latitude
  ? Number(form.latitude)
  : undefined,

longitude:
  form.longitude
  ? Number(form.longitude)
  : undefined,

      launchDate:
        form.launchDate || undefined,

      completionDate:
        form.completionDate || undefined,

    },

    {
     onSuccess(){
  setStep(1);
  onClose();
}
    }
  );

}



  if(!open) return null;



  return (

    <div className="
      fixed inset-0 z-50
      bg-black/50
      flex items-center justify-center
      p-5
    ">


      <div className="
        bg-white
        rounded-3xl
        w-full
        max-w-3xl
        p-8
      ">



        <div className="
          flex justify-between items-center
        ">

          <div>

            <h2 className="
              text-2xl
              font-black
            ">
              Create Project
            </h2>


            <p className="text-slate-500">
              Step {step} of 6
            </p>

          </div>


          <button onClick={onClose}>

            <X/>

          </button>


        </div>





        {/* STEP 1 */}


        {step===1 && (

          <div className="
            mt-8
            space-y-5
          ">


            <input
              placeholder="Project Name"
              value={form.name}
              onChange={(e)=>
                update(
                  "name",
                  e.target.value
                )
              }
              className="
              w-full
              rounded-xl
              border
              p-4
              "
            />



            <input

              placeholder="Developer Name"

              value={form.developerName}

              onChange={(e)=>
                update(
                  "developerName",
                  e.target.value
                )
              }

              className="
              w-full
              rounded-xl
              border
              p-4
              "

            />




            <textarea

              placeholder="Short Description"

              value={form.shortDescription}

              onChange={(e)=>
                update(
                  "shortDescription",
                  e.target.value
                )
              }

              className="
              w-full
              rounded-xl
              border
              p-4
              "

            />





            <textarea

              placeholder="Detailed Description"

              value={form.description}

              onChange={(e)=>
                update(
                  "description",
                  e.target.value
                )
              }

              className="
              w-full
              h-32
              rounded-xl
              border
              p-4
              "

            />





            <select
  value={form.projectType}
  onChange={(e)=>
    update(
      "projectType",
      e.target.value
    )
  }
  className="
    w-full
    rounded-xl
    border
    p-4
  "
>

  <option value="RESIDENTIAL">
    RESIDENTIAL
  </option>

  <option value="COMMERCIAL">
    COMMERCIAL
  </option>

  <option value="PLOT">
    PLOT
  </option>

</select>


<select
  value={form.projectStatus}
  onChange={(e)=>
    update(
      "projectStatus",
      e.target.value
    )
  }
  className="
    w-full
    rounded-xl
    border
    p-4
  "
>

  <option value="ACTIVE">
    ACTIVE
  </option>

  <option value="UPCOMING">
    UPCOMING
  </option>

  <option value="COMPLETED">
    COMPLETED
  </option>

</select>



            <button

              onClick={()=>
                setStep(2)
              }

              className="
              flex
              items-center
              justify-center
              gap-2
              w-full
              rounded-xl
              bg-black
              p-4
              text-white
              "

            >

              Continue

              <ArrowRight size={18}/>

            </button>


          </div>

        )}

        {/* STEP 2 */}

        {step===2 && (

          <div className="mt-8 space-y-5">


            <input
              placeholder="Full Address"
              value={form.location}
              onChange={(e)=>
                update(
                  "location",
                  e.target.value
                )
              }
              className="
              w-full
              rounded-xl
              border
              p-4
              "
            />



            <div className="grid gap-5 md:grid-cols-2">


              <input
                placeholder="City"
                value={form.city}
                onChange={(e)=>
                  update(
                    "city",
                    e.target.value
                  )
                }
                className="
                rounded-xl
                border
                p-4
                "
              />



              <input
                placeholder="State"
                value={form.state}
                onChange={(e)=>
                  update(
                    "state",
                    e.target.value
                  )
                }
                className="
                rounded-xl
                border
                p-4
                "
              />


            </div>




            <input
              placeholder="Latitude"
              value={form.latitude}
              onChange={(e)=>
                update(
                  "latitude",
                  e.target.value
                )
              }
              className="
              w-full
              rounded-xl
              border
              p-4
              "
            />



            <input
              placeholder="Longitude"
              value={form.longitude}
              onChange={(e)=>
                update(
                  "longitude",
                  e.target.value
                )
              }
              className="
              w-full
              rounded-xl
              border
              p-4
              "
            />





            <div className="flex gap-4">


              <button
                onClick={()=>
                  setStep(1)
                }
                className="
                w-full
                rounded-xl
                border
                p-4
                "
              >
                Back
              </button>




              <button
                onClick={()=>
                  setStep(3)
                }
                className="
                w-full
                rounded-xl
                bg-black
                p-4
                text-white
                "
              >
                Continue
              </button>


            </div>


          </div>

        )}

{/* STEP 3 */}

{step===3 && (

<div className="mt-8 space-y-5">


<div className="grid gap-5 md:grid-cols-2">


<input
placeholder="Total Units"
type="number"
value={form.totalUnits}
onChange={(e)=>
update(
"totalUnits",
e.target.value
)
}
className="rounded-xl border p-4"
/>



<input
placeholder="Available Units"
type="number"
value={form.availableUnits}
onChange={(e)=>
update(
"availableUnits",
e.target.value
)
}
className="rounded-xl border p-4"
/>


</div>





<input
placeholder="Total Area (sq.ft)"
type="number"
value={form.totalArea}
onChange={(e)=>
update(
"totalArea",
e.target.value
)
}
className="w-full rounded-xl border p-4"
/>





<div className="grid gap-5 md:grid-cols-2">


<input
placeholder="Minimum Price"
type="number"
value={form.priceRangeMin}
onChange={(e)=>
update(
"priceRangeMin",
e.target.value
)
}
className="rounded-xl border p-4"
/>




<input
placeholder="Maximum Price"
type="number"
value={form.priceRangeMax}
onChange={(e)=>
update(
"priceRangeMax",
e.target.value
)
}
className="rounded-xl border p-4"
/>


</div>






<input
placeholder="RERA Number"
value={form.reraNumber}
onChange={(e)=>
update(
"reraNumber",
e.target.value
)
}
className="w-full rounded-xl border p-4"
/>





<label className="flex items-center gap-3">

<input
type="checkbox"
checked={form.reraApproved}
onChange={(e)=>
setForm(prev=>({
...prev,
reraApproved:e.target.checked
}))
}
/>

RERA Approved

</label>






<div className="grid gap-5 md:grid-cols-2">


<input
type="date"
value={form.launchDate}
onChange={(e)=>
update(
"launchDate",
e.target.value
)
}
className="rounded-xl border p-4"
/>



<input
type="date"
value={form.completionDate}
onChange={(e)=>
update(
"completionDate",
e.target.value
)
}
className="rounded-xl border p-4"
/>



</div>







<div className="flex gap-4">


<button
onClick={()=>
setStep(2)
}
className="w-full rounded-xl border p-4"
>
Back
</button>




<button
onClick={()=>
setStep(4)
}
className="w-full rounded-xl bg-black p-4 text-white"
>
Continue
</button>


</div>


</div>

)}
{/* STEP 4 */}

{step===4 && (

<div className="mt-8 space-y-6">


<h3 className="text-lg font-bold">
Amenities
</h3>


<div className="grid grid-cols-2 gap-3 md:grid-cols-4">


{[
"Swimming Pool",
"Gym",
"Club House",
"Garden",
"Security",
"Parking",
"Kids Area",
"CCTV",
"Power Backup",
"Park",
"Lift",
"Jogging Track",
"Temple",
"Sports Area"
].map(item=>(


<button
key={item}
onClick={()=>
toggleArray(
"amenities",
item
)
}
className={`
rounded-xl
border
p-3
text-sm
${
form.amenities.includes(item)
?
"bg-black text-white"
:
"bg-white"
}
`}
>

{item}

</button>


))}


</div>





<h3 className="text-lg font-bold">
Project Highlights
</h3>



<div className="grid grid-cols-2 gap-3 md:grid-cols-3">


{[
"Prime Location",
"High ROI Potential",
"Premium Construction",
"Near Highway",
"Ready To Move",
"Luxury Lifestyle"
].map(item=>(


<button
key={item}
onClick={()=>
toggleArray(
"highlights",
item
)
}
className={`
rounded-xl
border
p-3
text-sm
${
form.highlights.includes(item)
?
"bg-emerald-600 text-white"
:
"bg-white"
}
`}
>

{item}

</button>


))}


</div>





<div className="flex gap-4">


<button
onClick={()=>
setStep(3)
}
className="
w-full
rounded-xl
border
p-4
"
>
Back
</button>



<button
onClick={()=>
setStep(5)
}
className="
w-full
rounded-xl
bg-black
p-4
text-white
"
>
Continue
</button>


</div>


</div>

)}
{/* STEP 5 */}

{step===5 && (
  console.log("STEP 5 RENDERED"),


<div className="mt-8 space-y-5">


<input
type="file"
accept="image/*"
onChange={(e)=>{

 console.log("FILE SELECTED", e.target.files);

 if(e.target.files?.[0]){
   uploadHero(e.target.files[0]);
 }

}}
className="
w-full
rounded-xl
border
p-4
"
/>

<button
onClick={() => setShowMedia(true)}
className="
w-full
rounded-xl
bg-emerald-600
p-4
text-white
"
>
Choose From Media Library
</button>


{showMedia && (
<div className="rounded-xl border p-4">

<MediaLibrary

onSelect={(media:any)=>{

console.log("MEDIA SELECTED:", media);

setForm(prev=>({
 ...prev,
 heroImage: media.url
}));

setShowMedia(false);

}}

/>

</div>
)}


<button
onClick={() => setShowMedia(true)}
className="
w-full
rounded-xl
bg-emerald-600
p-4
text-white
"
>
Choose From Media Library
</button>





<input
placeholder="Hero Image URL"
value={form.heroImage}
onChange={(e)=>
update(
"heroImage",
e.target.value
)
}
className="
w-full
rounded-xl
border
p-4
"
/>



<h3 className="font-bold">
Gallery Images
</h3>



{form.images.map(
(image,index)=>(

<input
key={index}
placeholder={`Image URL ${index+1}`}
value={image}
onChange={(e)=>
updateImage(
index,
e.target.value
)
}
className="
w-full
rounded-xl
border
p-4
"
/>

))}



<button

onClick={addImage}

className="
w-full
rounded-xl
border
p-3
"

>
+ Add Image
</button>





<input
placeholder="Walkthrough Video URL"
value={form.walkthroughUrl}
onChange={(e)=>
update(
"walkthroughUrl",
e.target.value
)
}
className="
w-full
rounded-xl
border
p-4
"
/>




<input
placeholder="Virtual Tour URL"
value={form.virtualTourUrl}
onChange={(e)=>
update(
"virtualTourUrl",
e.target.value
)
}
className="
w-full
rounded-xl
border
p-4
"
/>





<input
placeholder="Brochure PDF URL"
value={form.brochureUrl}
onChange={(e)=>
update(
"brochureUrl",
e.target.value
)
}
className="
w-full
rounded-xl
border
p-4
"
/>





<div className="flex gap-4">


<button

onClick={()=>
setStep(4)
}

className="
w-full
rounded-xl
border
p-4
"

>
Back
</button>



<button

onClick={()=>
setStep(6)
}

className="
w-full
rounded-xl
bg-black
p-4
text-white
"

>
Continue
</button>


</div>


</div>

)}
{/* STEP 6 */}

{step===6 && (

<div className="mt-8 space-y-6">


<input
placeholder="SEO Title"
value={form.seoTitle}
onChange={(e)=>
update(
"seoTitle",
e.target.value
)
}
className="
w-full
rounded-xl
border
p-4
"
/>



<textarea

placeholder="SEO Description"

value={form.seoDescription}

onChange={(e)=>
update(
"seoDescription",
e.target.value
)
}

className="
w-full
h-28
rounded-xl
border
p-4
"

/>





<label className="
flex
items-center
gap-3
">


<input

type="checkbox"

checked={form.isFeatured}

onChange={(e)=>
setForm(prev=>({
...prev,
isFeatured:e.target.checked
}))
}

/>


Featured Project


</label>






<label className="
flex
items-center
gap-3
">


<input

type="checkbox"

checked={form.isPublished}

onChange={(e)=>
setForm(prev=>({
...prev,
isPublished:e.target.checked
}))
}

/>


Publish Project


</label>






<div className="flex gap-4">


<button

onClick={()=>
setStep(5)
}

className="
w-full
rounded-xl
border
p-4
"

>
Back
</button>





<button

onClick={submit}

disabled={createProject.isPending}

className="
w-full
rounded-xl
bg-emerald-600
p-4
font-bold
text-white
"

>

{
createProject.isPending
?
"Creating..."
:
"Create Project"
}


</button>



</div>


</div>

)}

      </div>


    </div>

  );

}