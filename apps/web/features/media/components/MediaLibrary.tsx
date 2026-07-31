"use client";

const MEDIA_URL = process.env.NEXT_PUBLIC_MEDIA_URL;

import { useState } from "react";

import { useProjects } from "@/features/projects/hooks/use-projects";

import {
  useMedia,
  useUploadMedia,
  useDeleteMedia,
} from "../hooks/useMedia";


const globalCategories = [

  "GENERAL",

  "LOGO",

  "FAVICON",

  "HERO",

  "ABOUT",

];


const projectCategories = [

  "PROJECT_COVER",

  "PROJECT_GALLERY",

  "PROJECT_VIDEO",

  "WALKTHROUGH",

  "VIRTUAL_TOUR",

];


export default function MediaLibrary({
  onSelect,
}:{
  onSelect?: (media:any)=>void;
}){

  const {
    data:media=[],
    isLoading,
  } = useMedia();


  const {
    data:projects=[],
  } = useProjects();


  const [mode,setMode] =
    useState<"GLOBAL"|"PROJECT">("GLOBAL");


  const [projectId,setProjectId] =
    useState("");


  const upload =
    useUploadMedia();


  const remove =
    useDeleteMedia();



  const [category,setCategory] =
    useState("GENERAL");


  const [file,setFile] =
    useState<File|null>(null);



  function handleUpload(){

    if(!file)
      return;


    const form =
      new FormData();


    form.append(
      "category",
      category
    );


    form.append(
      "type",
      file.type.startsWith("video")
      ? "VIDEO"
      : "IMAGE"
    );


    form.append(
      "file",
      file
    );


    if(projectId){
      form.append(
        "projectId",
        projectId
      );
    }


    console.log("UPLOAD VALUES", {
      projectId,
      category,
      mode
    });


    upload.mutate(form,{

      onSuccess(data:any){

        console.log("UPLOADED MEDIA:", data);

        if(onSelect){

          onSelect(data);

        }

      }

    });


    setFile(null);

  }




  if(isLoading)
    return <p>Loading media...</p>;



  return (

    <div className="space-y-6">


      <div className="rounded-2xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-bold">
          Upload Media
        </h2>


        <div className="flex flex-col gap-4 md:flex-row">


          <select

            value={mode}

            onChange={
              e=>{
                const newMode =
                  e.target.value as "GLOBAL"|"PROJECT";

                setMode(newMode);

                setProjectId("");

                if(newMode==="PROJECT"){
                  setCategory("PROJECT_COVER");
                } else {
                  setCategory("GENERAL");
                }
              }
            }

            className="rounded-lg border px-4 py-2"

          >

            <option value="GLOBAL">
              Website Media
            </option>

            <option value="PROJECT">
              Project Media
            </option>

          </select>



          {
          mode==="PROJECT" && (

          <select

            value={projectId}

            onChange={
              e=>setProjectId(e.target.value)
            }

            className="rounded-lg border px-4 py-2"

          >

            <option value="">
              Select Project
            </option>

            {
              projects.map((p:any)=>(

                <option
                  key={p.id}
                  value={p.id}
                >
                  {p.name}
                </option>

              ))
            }

          </select>

          )
          }



          <select

            value={category}

            onChange={
              e=>setCategory(e.target.value)
            }

            className="rounded-lg border px-4 py-2"

          >

            {
              (mode==="PROJECT"
              ? projectCategories
              : globalCategories
              ).map(c=>(

                <option
                  key={c}
                  value={c}
                >
                  {c}
                </option>

              ))
            }

          </select>



          <input

            type="file"

            onChange={
              e=>
              setFile(
                e.target.files?.[0] || null
              )
            }

            className="rounded-lg border p-2"

          />



          <button

            onClick={handleUpload}

            className="
            rounded-lg
            bg-emerald-600
            px-5
            py-2
            text-white
            "

          >

            Upload

          </button>


        </div>


      </div>




      <div className="grid gap-5 md:grid-cols-3">


        {
          media.map((item:any)=>(


            <div

              key={item.id}

              className="
              overflow-hidden
              rounded-2xl
              border
              bg-white
              "

            >


              {
                item.type==="VIDEO"

                ?

                <video
                  src={`${MEDIA_URL}${item.url}`}
                  controls
                  className="h-48 w-full object-cover"
                />

                :

                <img

                  src={`${MEDIA_URL}${item.url}`}

                  className="
                  h-48
                  w-full
                  object-cover
                  "

                />

              }



              <div className="p-4">


                <p className="font-semibold">
                  {item.category}
                </p>


                <button

                  onClick={()=>
                    remove.mutate(item.id)
                  }

                  className="
                  mt-3
                  text-sm
                  text-red-500
                  "

                >

                  Delete

                </button>


                {
                  onSelect && (

                    <button

                      onClick={()=>
                        onSelect(item)
                      }

                      className="
                      mt-3
                      ml-3
                      text-sm
                      text-emerald-600
                      "

                    >

                      Select

                    </button>

                  )
                }


              </div>


            </div>


          ))
        }


      </div>


    </div>

  );

}
