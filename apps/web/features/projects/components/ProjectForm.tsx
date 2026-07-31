"use client";

import {
  useState,
} from "react";

import {
  X,
} from "lucide-react";

import {
  useCreateProject,
} from "../hooks/use-create-project";



export default function ProjectForm({
  open,
  onClose,
}: {
  open:boolean;
  onClose:()=>void;
}) {


  const mutation =
    useCreateProject();



  const [form,setForm] =
    useState({

      name:"",
      description:"",
      location:"",
      developerName:"",

      totalUnits:0,
      availableUnits:0,

      totalArea:0,

      priceRangeMin:0,
      priceRangeMax:0,

      reraNumber:"",
      reraApproved:false,

      launchDate:"",
      completionDate:"",

      brochureUrl:"",

      projectStatus:"ACTIVE",
      projectType:"RESIDENTIAL",

      amenities:"",
      images:"",

    });





  if(!open) return null;





  function update(
    key:string,
    value:any
  ){

    setForm((prev)=>({
      ...prev,
      [key]:value,
    }));

  }






  function submit(
    e:React.FormEvent
  ){

    e.preventDefault();


    mutation.mutate({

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


      amenities:
        form.amenities
        .split(",")
        .map(x=>x.trim())
        .filter(Boolean),


      images:
        form.images
        .split(",")
        .map(x=>x.trim())
        .filter(Boolean),

    },{

      onSuccess(){

        onClose();

      }

    });


  }





  return (

    <div className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black/40
      p-4
    ">



      <div className="
        max-h-[90vh]
        w-full
        max-w-3xl
        overflow-y-auto
        rounded-3xl
        bg-white
        p-8
      ">


        <div className="flex items-center justify-between">


          <h2 className="text-2xl font-bold">
            Add Project
          </h2>


          <button
            onClick={onClose}
          >

            <X/>

          </button>


        </div>





        <form
          onSubmit={submit}
          className="mt-6 grid gap-5 md:grid-cols-2"
        >



          {([
            ["name","Project Name"],
            ["developerName","Developer Name"],
            ["location","Location"],
            ["projectType","Project Type"],
            ["projectStatus","Status"],
            ["reraNumber","RERA Number"],
            ["brochureUrl","Brochure URL"],
            ["launchDate","Launch Date"],
            ["completionDate","Completion Date"],
          ] as [string,string][]).map(([key,label])=>(


            <input

              key={key}

              value={(form as any)[key]}

              onChange={(e)=>
                update(
                  key,
                  e.target.value
                )
              }

              placeholder={label}

              className="
                rounded-xl
                border
                p-3
              "

            />


          ))}






          {([
            ["totalUnits","Total Units"],
            ["availableUnits","Available Units"],
            ["totalArea","Total Area"],
            ["priceRangeMin","Min Price"],
            ["priceRangeMax","Max Price"],
          ] as [string,string][]).map(([key,label])=>(


            <input

              key={key}

              type="number"

              value={(form as any)[key]}

              onChange={(e)=>
                update(
                  key,
                  e.target.value
                )
              }

              placeholder={label}

              className="
                rounded-xl
                border
                p-3
              "

            />


          ))}






          <textarea

            placeholder="Description"

            value={form.description}

            onChange={(e)=>
              update(
                "description",
                e.target.value
              )
            }

            className="
              rounded-xl
              border
              p-3
              md:col-span-2
            "

          />





          <input

            placeholder="Amenities comma separated"

            value={form.amenities}

            onChange={(e)=>
              update(
                "amenities",
                e.target.value
              )
            }

            className="
              rounded-xl
              border
              p-3
            "

          />



          <input

            placeholder="Images URLs comma separated"

            value={form.images}

            onChange={(e)=>
              update(
                "images",
                e.target.value
              )
            }

            className="
              rounded-xl
              border
              p-3
            "

          />





          <label className="flex items-center gap-2">

            <input

              type="checkbox"

              checked={form.reraApproved}

              onChange={(e)=>
                update(
                  "reraApproved",
                  e.target.checked
                )
              }

            />

            RERA Approved

          </label>





          <button

            disabled={mutation.isPending}

            className="
              rounded-xl
              bg-black
              py-3
              text-white
              md:col-span-2
            "

          >

            {
              mutation.isPending
              ?
              "Saving..."
              :
              "Create Project"
            }


          </button>




        </form>


      </div>


    </div>

  );

}