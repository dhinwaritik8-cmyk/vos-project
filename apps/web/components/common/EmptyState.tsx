
export default function EmptyState({
  message="No data found"
}:{
  message?:string;
}){

 return (
  <div className="rounded-2xl border bg-white p-8 text-center text-slate-500">
    {message}
  </div>
 );

}
