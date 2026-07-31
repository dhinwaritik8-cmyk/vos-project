"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { api } from "@/lib/axios";


export default function ProjectMediaUpload({

  projectId,

  onUploaded,

}:{

  projectId:string;

  onUploaded?:()=>void;

}) {


  const [file,setFile] =
    useState<File | null>(null);


  const [type,setType] =
    useState("IMAGE");


  const [category,setCategory] =
    useState("PROJECT_GALLERY");


  const [loading,setLoading] =
    useState(false);



  async function upload(){


    if(!file) return;



    setLoading(true);


    try{


      const formData =
        new FormData();


      formData.append(
        "file",
        file
      );


      formData.append(
        "type",
        type
      );


      formData.append(
        "category",
        category
      );


      formData.append(
        "projectId",
        projectId
      );



      await api.post(

        "/media/upload",

        formData,

        {
          headers:{
            "Content-Type":"multipart/form-data",
          },
        }

      );



      setFile(null);


      onUploaded?.();


    }
    catch(error){

      console.log(error);

      alert("Upload failed");

    }
    finally{

      setLoading(false);

    }


  }





return (

<div className="
rounded-3xl
border
bg-white
p-6
space-y-5
">


<h3 className="
text-xl
font-black
">

Upload Project Media

</h3>



<select

value={category}

onChange={(e)=>
 setCategory(e.target.value)
}

className="
w-full
rounded-xl
border
p-3
"

>

<option value="PROJECT_COVER">
Cover Image
</option>

<option value="PROJECT_GALLERY">
Gallery Image
</option>

<option value="PROJECT_VIDEO">
Project Video
</option>

<option value="WALKTHROUGH">
Walkthrough
</option>

<option value="VIRTUAL_TOUR">
Virtual Tour
</option>

<option value="MODEL_3D">
3D Model
</option>

<option value="BROCHURE">
Brochure
</option>


</select>





<input

type="file"

onChange={(e)=>
 setFile(
  e.target.files?.[0] || null
 )
}

className="
w-full
rounded-xl
border
p-3
"

/>





<button

onClick={upload}

disabled={loading}

className="
flex
items-center
justify-center
gap-2
w-full
rounded-xl
bg-black
p-3
text-white
font-bold
"

>

<Upload size={18}/>

{
loading
?
"Uploading..."
:
"Upload"
}

</button>



</div>

);


}