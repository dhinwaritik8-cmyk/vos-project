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
Circle,
} from "react-konva";


import useImage from "use-image";



export default function ProjectLayoutEditor({

layout,
projectId,
editingPlot,
onSaved,

}:{

layout:any;
projectId:string;
editingPlot?:any;
onSaved?:()=>void;

}){


const containerRef =
useRef<HTMLDivElement>(null);



const [size,setSize] =
useState({

width:900,

height:600,

});



const [image] =
useImage(
`${process.env.NEXT_PUBLIC_MEDIA_URL}${layout.mapUrl}`
);



const [points,setPoints] =
useState<number[]>([]);



const [properties,setProperties] =
useState<any[]>([]);



const [selectedProperty,setSelectedProperty] =
useState<any>(null);



const [saving,setSaving] =
useState(false);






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








useEffect(()=>{


async function loadProperties(){


const res =
await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/properties/project/${projectId}`

);



const data =
await res.json();


setProperties(data);



}



if(projectId){

loadProperties();

}



},[projectId]);









useEffect(()=>{


if(!editingPlot)
return;



const geometry =
editingPlot.geometry;



if(
geometry?.type==="polygon"
){


const arr:number[]=[];


geometry.points.forEach(
(p:any)=>{


arr.push(

(p.x/100)
*
size.width

);


arr.push(

(p.y/100)
*
size.height

);


}

);


setPoints(arr);


}



const property =
properties.find(
(item)=>
item.id===editingPlot.propertyId
);



setSelectedProperty(
property || null
);



},[
editingPlot,
properties,
size
]);









function addPoint(e:any){


if(editingPlot)
return;



const stage =
e.target.getStage();


const pointer =
stage.getPointerPosition();



if(!pointer)
return;



setPoints(prev=>[

...prev,

pointer.x,

pointer.y

]);


}









function movePoint(
index:number,
e:any
){


const pos =
e.target.position();



setPoints(prev=>{


const updated =
[...prev];


updated[index*2] =
pos.x;


updated[index*2+1] =
pos.y;


return updated;


});


}









function convertGeometry(){


const converted:any[]=[];



for(
let i=0;
i<points.length;
i+=2
){


converted.push({

x:Number(
(
((points[i] ?? 0)/size.width)
*
100
).toFixed(2)
),


y:Number(
(
((points[i+1] ?? 0)/size.height)
*
100
).toFixed(2)
),


});


}



return {

type:"polygon",

points:converted

};


}
async function savePlot(){


if(points.length < 6){

alert(
"Draw polygon first"
);

return;

}



if(!selectedProperty){

alert(
"Select property"
);

return;

}



try{


setSaving(true);



const geometry =
convertGeometry();



const body={


plotNumber:
selectedProperty.title,


propertyId:
selectedProperty.id,


area:
selectedProperty.area,


price:
selectedProperty.price,


facing:
selectedProperty.facing,


geometry,


};



let url =
"";


let method =
"";



if(editingPlot){


url =
`${process.env.NEXT_PUBLIC_API_URL}/project-layouts/plot/${editingPlot.id}`;


method =
"PATCH";


}
else{


url =
`${process.env.NEXT_PUBLIC_API_URL}/project-layouts/${layout.id}/plots`;


method =
"POST";


}



const auth =
JSON.parse(
localStorage.getItem("auth-storage") || "{}"
);



const res =
await fetch(

url,

{

method,


headers:{

"Content-Type":"application/json",

Authorization:
`Bearer ${auth?.state?.accessToken}`

},


body:
JSON.stringify(body)

}

);



if(!res.ok){

throw new Error(
"Save failed"
);

}



await res.json();



alert(
editingPlot
?
"Plot updated"
:
"Plot created"
);



setPoints([]);

setSelectedProperty(null);



if(onSaved){

onSaved();

}



}

catch(error){

console.log(error);

alert(
"Something went wrong"
);

}

finally{

setSaving(false);

}



}







function clear(){

setPoints([]);

}
return (

<div className="
space-y-5
">


<h2 className="
text-2xl
font-black
">

{
editingPlot
?
"Edit Plot"
:
"Create Plot"

}

</h2>




<select

value={
selectedProperty?.id || ""
}


onChange={(e)=>{


const property =
properties.find(
(p)=>p.id===e.target.value
);


setSelectedProperty(property);


}}


className="
w-full
border
rounded-xl
px-4
py-3
"

>


<option value="">

Select Property

</option>



{

properties.map(
(property)=>(


<option

key={property.id}

value={property.id}

>

{property.title}
{" - ₹"}
{property.price}

</option>


)

)

}



</select>







<div

ref={containerRef}

className="
border
rounded-3xl
overflow-hidden
"

>


<Stage

width={size.width}

height={size.height}

onClick={addPoint}

onTap={addPoint}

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

points.length >= 4 && (

<Line

points={points}

closed

fill="rgba(16,185,129,0.4)"

stroke="green"

strokeWidth={3}

/>

)

}






{
editingPlot &&

points.map((_,index)=>{


if(index % 2 !== 0)
return null;



const pointIndex =
index / 2;



return (

<Circle

key={pointIndex}

x={
points[index]
}

y={
points[index+1]
}


radius={8}


fill="white"


stroke="green"


strokeWidth={3}


draggable


onDragMove={(e)=>{

movePoint(
pointIndex,
e
);

}}


/>

)

})

}



</Layer>


</Stage>


</div>







<div className="
flex
gap-3
flex-wrap
">


<button

onClick={savePlot}

disabled={saving}

className="
bg-emerald-600
text-white
rounded-xl
px-5
py-3
"

>

{
saving
?
"Saving..."
:
"Save Plot"
}

</button>






<button

onClick={clear}

className="
bg-red-500
text-white
rounded-xl
px-5
py-3
"

>

Clear

</button>



</div>




</div>

)

}