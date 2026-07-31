import MediaLibrary from "@/features/media/components/MediaLibrary";


export default function Page(){

return (

<div className="space-y-6">

<h1 className="text-3xl font-bold">
Media Library
</h1>


<p className="text-slate-500">
Manage website images and videos
</p>


<MediaLibrary/>


</div>

);

}
