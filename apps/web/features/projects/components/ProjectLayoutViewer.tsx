"use client";

import {
useState,
useRef,
useEffect,
} from "react";


import {
Stage,
Layer,
Image as KonvaImage,
Line,
} from "react-konva";


import useImage from "use-image";



export default function ProjectLayoutViewer({

layout,
onEditPlot,
onDeleted,

}:{

layout:any;
onEditPlot?:(plot:any)=>void;
onDeleted?:()=>void;

}){



const containerRef =
useRef<HTMLDivElement>(null);



const [size,setSize] =
useState({

width:900,

height:600,

});



const [selected,setSelected] =
useState<any>(null);



const [image] =
useImage(
`${process.env.NEXT_PUBLIC_MEDIA_URL}${layout.mapUrl}`
);





useEffect(()=>{


function resize(){


if(!containerRef.current)
return;


const width =
containerRef.current.offsetWidth;



setSize({

width,

height:
width * 0.666,

});


}



resize();


window.addEventListener(
"resize",
resize
);



return()=>{

window.removeEventListener(
"resize",
resize
);

}


},[]);








function polygonPoints(plot:any){


const points =
plot.geometry?.points || [];



const result:number[]=[];



points.forEach(
(p:any)=>{


result.push(

(p.x / 100)
*
size.width

);


result.push(

(p.y / 100)
*
size.height

);


}

);



return result;


}







function rectanglePoints(plot:any){


return [

(plot.geometry.x / 100)
*
size.width,


(plot.geometry.y / 100)
*
size.height,


((plot.geometry.x + plot.geometry.width) / 100)
*
size.width,


(plot.geometry.y / 100)
*
size.height,


((plot.geometry.x + plot.geometry.width) / 100)
*
size.width,


((plot.geometry.y + plot.geometry.height) / 100)
*
size.height,


(plot.geometry.x / 100)
*
size.width,


((plot.geometry.y + plot.geometry.height) / 100)
*
size.height,

];

}








async function deletePlot(){


if(!selected)
return;



const confirmDelete =
window.confirm(
"Delete this plot?"
);



if(!confirmDelete)
return;




const auth =
JSON.parse(
localStorage.getItem("auth-storage") || "{}"
);



await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/project-layouts/plot/${selected.id}`,

{

method:"DELETE",

headers:{

Authorization:
`Bearer ${auth?.state?.accessToken}`

}

}

);



setSelected(null);



if(onDeleted){

onDeleted();

}


}








return (

<div className="
relative
w-full
rounded-3xl
border
overflow-hidden
">


<div

ref={containerRef}

className="
w-full
"

>


<Stage

width={size.width}

height={size.height}

>


<Layer>



{

image && (

<KonvaImage

image={image}

width={size.width}

height={size.height}

/>

)

}







{

layout.plots?.map(

(plot:any)=>(


<Line

key={plot.id}


points={

plot.geometry?.type==="polygon"

?

polygonPoints(plot)

:

rectanglePoints(plot)

}


closed



fill={

plot.status==="AVAILABLE"

?

"rgba(34,197,94,0.4)"

:

plot.status==="SOLD"

?

"rgba(239,68,68,0.4)"

:

"rgba(234,179,8,0.4)"

}



stroke={

plot.status==="AVAILABLE"

?

"green"

:

plot.status==="SOLD"

?

"red"

:

"orange"

}



strokeWidth={3}



onClick={()=>setSelected(plot)}

onTap={()=>setSelected(plot)}


/>


)

)

}



</Layer>


</Stage>


</div>








{

selected && (

<div className="
fixed
bottom-5
left-5
right-5
md:left-auto
md:right-5
md:top-5
md:bottom-auto
bg-white
rounded-3xl
shadow-xl
p-6
md:w-80
space-y-4
z-50
">



<h2 className="
text-xl
font-black
">

Plot {selected.plotNumber}

</h2>



<p>

Area:
{" "}
{selected.property?.area || selected.area || "-"}

sq.ft

</p>




<p>

Price:
{" "}
₹
{selected.property?.price || selected.price || "-"}

</p>




<p>

Facing:
{" "}
{selected.property?.facing || selected.facing || "-"}

</p>




<p>

Status:
{" "}
{selected.status}

</p>





<button

onClick={()=>{

if(onEditPlot){

onEditPlot(selected);

}

setSelected(null);

}}

className="
w-full
bg-emerald-600
text-white
rounded-xl
px-4
py-3
font-bold
"

>

Edit Plot

</button>







<button

onClick={deletePlot}

className="
w-full
bg-red-500
text-white
rounded-xl
px-4
py-3
font-bold
"

>

Delete Plot

</button>







<button

onClick={()=>setSelected(null)}

className="
w-full
bg-black
text-white
rounded-xl
px-4
py-3
"

>

Close

</button>



</div>

)

}



</div>

)

}