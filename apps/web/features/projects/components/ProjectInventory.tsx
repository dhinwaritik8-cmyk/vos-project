"use client";

import {
  Plus,
  Home,
} from "lucide-react";

import { useState } from "react";

import {
  useCreateProperty,
} from "../hooks/use-create-property";

import {
  useProjectProperties,
} from "../hooks/use-project-properties";
import {
  useDeleteProperty,
} from "../hooks/use-delete-property";

import {
toast,
} from "sonner";
import {
  useUpdatePropertyStatus,
} from "../hooks/use-update-property-status";
import {
useUpdateProperty,
} from "../hooks/use-update-property";
export default function ProjectInventory({

projectId,

}:{

projectId:string;

}) {



const createProperty =
useCreateProperty(projectId);
const deleteProperty =
useDeleteProperty(projectId);


const updateStatus =
useUpdatePropertyStatus(projectId);
const updateProperty =
useUpdateProperty(projectId);
const {
  data: properties = [],
  isLoading,
} = useProjectProperties(projectId);


const [showForm,setShowForm] =
useState(false);
const [editItem,setEditItem] =
useState<any>(null);
const [deleteItem,setDeleteItem] =
useState<any>(null);
const [search,setSearch] =
useState("");

const [statusFilter,setStatusFilter] =
useState("ALL");

const [categoryFilter,setCategoryFilter] =
useState("ALL");

const [facingFilter,setFacingFilter] =
useState("ALL");

const [form,setForm] =
useState({

title:"",
area:"",
price:"",
type:"PLOT",
status:"AVAILABLE",
facing:"",
category:"RESIDENTIAL",

});



function update(
key:string,
value:string
){

setForm(prev=>({

...prev,

[key]:value

}));

}

function resetForm(){

setForm({

title:"",
area:"",
price:"",
type:"PLOT",
status:"AVAILABLE",
facing:"",
category:"RESIDENTIAL",

});


setEditItem(null);

}


function save(){


const payload = {

title: form.title,

description:
`${form.category} ${form.type}`,

price:
Number(form.price),

location:
"Project Location",

type:
form.type,

status:
form.status,

area:
Number(form.area),

facing:
form.facing,

category:
form.category,

projectId,

};




if(editItem){


updateProperty.mutate({

id:editItem.id,

payload,

},

{

onSuccess(){

toast.success(
"Plot updated successfully"
);

resetForm();

setShowForm(false);

}
});

return;


}





createProperty.mutate(

payload,

{

onSuccess(){

toast.success(
"Plot created successfully"
);

resetForm();

setShowForm(false);

},


onError(error:any){

toast.error(

error.response?.data?.message ||
"Failed to create plot"

);

}

}

);
}
const filteredProperties =
properties.filter((item:any)=>{


const matchSearch =
item.title
?.toLowerCase()
.includes(
search.toLowerCase()
);


const matchStatus =
statusFilter==="ALL"
||
item.status===statusFilter;


const matchCategory =
categoryFilter==="ALL"
||
item.category===categoryFilter;


const matchFacing =
facingFilter==="ALL"
||
item.facing===facingFilter;


return (
matchSearch &&
matchStatus &&
matchCategory &&
matchFacing
);


});

return (

<section className="
rounded-3xl
border
bg-white
p-8
space-y-6
">


<div className="
flex
justify-between
items-center
">


<div>

<h2 className="
text-2xl
font-black
">

Inventory

</h2>

<p className="text-slate-500">

Manage plots and units

</p>

</div>



<button

onClick={()=>{

resetForm();

setShowForm(!showForm);

}}


className="
flex
gap-2
items-center
rounded-xl
bg-black
px-4
py-3
text-white
"

>

<Plus size={18}/>

Add Unit

</button>


</div>





{
showForm && (

<div className="
rounded-2xl
border
p-5
space-y-4
">


<input

placeholder="Plot / Unit Number"

value={form.title}

onChange={(e)=>
update(
"title",
e.target.value
)
}

className="
w-full
rounded-xl
border
p-3
"

/>



<input

placeholder="Area sq.ft"

value={form.area}

onChange={(e)=>
update(
"area",
e.target.value
)
}

className="
w-full
rounded-xl
border
p-3
"

/>

<input

placeholder="Facing (East/West/North/South)"

value={form.facing}

onChange={(e)=>
update(
"facing",
e.target.value
)
}

className="
w-full
rounded-xl
border
p-3
"

/>


<input

placeholder="Price"

value={form.price}

onChange={(e)=>
update(
"price",
e.target.value
)
}

className="
w-full
rounded-xl
border
p-3
"

/>


<select

value={form.category}

onChange={(e)=>
update(
"category",
e.target.value
)
}

className="
w-full
rounded-xl
border
p-3
"

>

<option>
RESIDENTIAL
</option>

<option>
COMMERCIAL
</option>

</select>

<select

value={form.status}

onChange={(e)=>
update(
"status",
e.target.value
)
}

className="
w-full
rounded-xl
border
p-3
"

>

<option>
AVAILABLE
</option>

<option>
HOLD
</option>

<option>
SOLD
</option>

</select>




<button

onClick={save}

disabled={createProperty.isPending}

className="
w-full
rounded-xl
bg-emerald-600
p-3
text-white
font-bold
disabled:opacity-50
"

>

{
editItem
?
"Update Plot"
:
createProperty.isPending
?
"Saving..."
:
"Save Unit"
}

</button>


</div>

)

}



<div className="
grid
gap-3
md:grid-cols-4
"></div>

<div className="
grid
gap-4
md:grid-cols-3
">


{
isLoading ?

<div>
Loading inventory...
</div>

:

filteredProperties.length === 0 ?

<div className="
rounded-2xl
border
p-5
">

<Home/>

<p className="
mt-3
font-bold
">

No units added yet

</p>

</div>


:

filteredProperties.map((item:any)=>(


<div

key={item.id}

className="
rounded-2xl
border
p-5
space-y-3
"

>
<div className="
grid
gap-3
md:grid-cols-4
">


<input

placeholder="Search plot number"

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

className="
rounded-xl
border
p-3
"

/>



<select

value={statusFilter}

onChange={(e)=>
setStatusFilter(e.target.value)
}

className="
rounded-xl
border
p-3
"

>

<option value="ALL">
All Status
</option>

<option value="AVAILABLE">
Available
</option>

<option value="HOLD">
Hold
</option>

<option value="SOLD">
Sold
</option>

</select>




<select

value={categoryFilter}

onChange={(e)=>
setCategoryFilter(e.target.value)
}

className="
rounded-xl
border
p-3
"

>

<option value="ALL">
All Category
</option>

<option value="RESIDENTIAL">
Residential
</option>

<option value="COMMERCIAL">
Commercial
</option>


</select>




<select

value={facingFilter}

onChange={(e)=>
setFacingFilter(e.target.value)
}

className="
rounded-xl
border
p-3
"

>

<option value="ALL">
All Facing
</option>

<option value="EAST">
East
</option>

<option value="WEST">
West
</option>

<option value="NORTH">
North
</option>

<option value="SOUTH">
South
</option>


</select>


</div>

<div className="
flex
justify-between
">

<h3 className="
font-black
">

Plot {item.title}

</h3>


<span

className={`
text-xs
px-3
py-1
rounded-full

${
item.status==="AVAILABLE"

?
"bg-green-100 text-green-700"

:
item.status==="SOLD"

?
"bg-red-100 text-red-700"

:
"bg-yellow-100 text-yellow-700"

}

`}

>

{item.status}

</span>


</div>



<p>
Area:
{" "}
{item.area} sq.ft
</p>


<p>
Price:
{" "}
₹{item.price}
</p>


<p>
Type:
{" "}
{item.type}
</p>


<p>
Facing:
{" "}
{item.facing || "-"}
</p>


<p>
Category:
{" "}
{item.category || "-"}
</p>
<select

value={item.status}

onChange={(e)=>
updateStatus.mutate(
{
id:item.id,
status:e.target.value
},
{

onSuccess(){

toast.success(
"Status updated"
);

},

onError(){

toast.error(
"Failed to update status"
);

}

}
)
}

className="
w-full
rounded-xl
border
p-2
"

>

<option value="AVAILABLE">
AVAILABLE
</option>


<option value="HOLD">
HOLD
</option>


<option value="SOLD">
SOLD
</option>


</select>
<button

onClick={()=>{

setEditItem(item);

setForm({

title:item.title || "",

area:item.area || "",

price:item.price || "",

type:item.type || "PLOT",

status:item.status || "AVAILABLE",

facing:item.facing || "",

category:item.category || "RESIDENTIAL",

});

setShowForm(true);

}}

className="
w-full
rounded-xl
bg-blue-600
p-2
text-white
font-bold
"

>

Edit Plot

</button>
<button

onClick={()=>{

setDeleteItem(item);

}}

className="
w-full
rounded-xl
bg-red-500
p-2
text-white
font-bold
"

>

Delete Plot

</button>

</div>


))


}


</div>



{
deleteItem && (

<div className="
fixed
inset-0
z-50
flex
items-center
justify-center
bg-black/50
p-5
">


<div className="
bg-white
rounded-3xl
p-6
w-full
max-w-md
space-y-5
">


<h2 className="
text-xl
font-black
">

Delete Plot?

</h2>



<p className="text-slate-500">

Are you sure you want to delete Plot:

<b>
{" "}
{deleteItem.title}
</b>

?

</p>



<div className="
flex
gap-3
">


<button

onClick={()=>setDeleteItem(null)}

className="
flex-1
rounded-xl
border
p-3
font-bold
"

>

Cancel

</button>



<button

onClick={()=>{

deleteProperty.mutate(
deleteItem.id,
{

onSuccess(){

toast.success(
"Plot deleted successfully"
);

setDeleteItem(null);

}

}

);

}}

className="
flex-1
rounded-xl
bg-red-500
p-3
text-white
font-bold
"

>

Delete

</button>



</div>


</div>


</div>

)

}



</section>


);


}