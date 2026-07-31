"use client";

import {
  Plus,
  Search,
  Trash2,
  RefreshCcw,
  Pencil,
  Building2,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import ProjectWizard from "@/features/projects/components/ProjectWizard";

import {
  useProjects,
} from "@/features/projects/hooks/use-projects";

import {
  useDeleteProject,
} from "@/features/projects/hooks/use-delete-project";

import {
  useUpdateInventory,
} from "@/features/projects/hooks/use-update-inventory";


export default function ProjectsPage() {


  const [showForm,setShowForm] =
    useState(false);


  const [search,setSearch] =
    useState("");



  const {
    data: projects = [],
    isLoading,
    isError,
  } = useProjects();



  const deleteMutation =
    useDeleteProject();



  const inventoryMutation =
    useUpdateInventory();



  const filteredProjects =
    projects.filter((project:any)=>

      project.name
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

    );



  if(isLoading){

    return (
      <div className="p-8">
        Loading projects...
      </div>
    );

  }



  if(isError){

    return (
      <div className="p-8 text-red-500">
        Failed to load projects
      </div>
    );

  }



  return (

    <div className="space-y-8">


      {/* HEADER */}

      <div className="
        flex
        flex-col
        gap-5
        md:flex-row
        md:items-center
        md:justify-between
      ">


        <div>

          <p className="
            text-sm
            font-semibold
            uppercase
            tracking-widest
            text-emerald-600
          ">
            Super Admin
          </p>


          <h1 className="
            mt-2
            text-4xl
            font-black
          ">
            Projects
          </h1>


          <p className="text-slate-500 mt-2">
            Manage all Vasundhara projects.
          </p>


        </div>



        <button

          onClick={()=>
            setShowForm(true)
          }

          className="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-black
            px-5
            py-3
            text-white
            font-semibold
          "

        >

          <Plus size={20}/>

          Add Project

        </button>


      </div>





      {/* SEARCH */}

      <div className="
        flex
        items-center
        gap-3
        rounded-2xl
        border
        bg-white
        px-5
        py-4
      ">


        <Search
          size={20}
          className="text-slate-400"
        />


        <input

          value={search}

          onChange={(e)=>
            setSearch(e.target.value)
          }

          placeholder="Search projects..."

          className="
            w-full
            outline-none
          "

        />


      </div>





      {/* COUNT */}

      <div className="font-bold">

        Total Projects:
        {" "}
        {filteredProjects.length}

      </div>






      {/* PROJECT CARDS */}

      <div className="
        grid
        gap-5
        md:grid-cols-2
        xl:grid-cols-3
      ">


        {filteredProjects.map(
          (project:any)=>(


          <div

            key={project.id}

            className="
              rounded-3xl
              border
              bg-white
              p-6
              shadow-sm
            "

          >


            <div className="
              flex
              items-center
              gap-4
            ">


              <div className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                bg-emerald-100
              ">

                <Building2
                  className="text-emerald-600"
                />

              </div>



              <div>

               <Link
 href={`/projects/${project.id}`}
 className="font-black text-lg hover:text-emerald-600"
>
 {project.name || "Untitled Project"}
</Link>


                <p className="text-sm text-slate-500">

                  {project.developerName}

                </p>


              </div>


            </div>




            <div className="mt-5 space-y-2 text-sm">


              <p>
                📍 {project.location}
              </p>


              <p>
                Units:
                {" "}
                {project.availableUnits ?? 0}
                /
                {project.totalUnits ?? 0}
              </p>


              <p>
                Status:
                {" "}
                {project.projectStatus ?? "ACTIVE"}
              </p>


            </div>





            <div className="
              mt-5
              flex
              justify-end
              gap-2
            ">


              <button

                onClick={()=>
                  inventoryMutation.mutate(
                    project.id
                  )
                }

                className="
                  rounded-lg
                  p-2
                  hover:bg-slate-100
                "

              >

                <RefreshCcw size={18}/>

              </button>





              <button

                className="
                  rounded-lg
                  p-2
                  hover:bg-slate-100
                "

              >

                <Pencil size={18}/>

              </button>





              <button

                onClick={()=>
                  deleteMutation.mutate(
                    project.id
                  )
                }

                className="
                  rounded-lg
                  p-2
                  text-red-500
                  hover:bg-red-50
                "

              >

                <Trash2 size={18}/>

              </button>


            </div>



          </div>


        ))}


      </div>






      <ProjectWizard

        open={showForm}

        onClose={()=>
          setShowForm(false)
        }

      />


    </div>

  );

}