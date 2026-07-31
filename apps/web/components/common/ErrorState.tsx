
export default function ErrorState({
  title="Something went wrong",
  description,
  action,
}:{
  title?:string;
  description?:string;
  action?:{
    label:string;
    onClick:()=>void;
  };
}){

 return (
  <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

    <h2 className="text-lg font-bold text-red-700">
      {title}
    </h2>

    {description && (
      <p className="mt-2 text-red-600">
        {description}
      </p>
    )}

    {action && (
      <button
        onClick={action.onClick}
        className="mt-5 rounded-xl bg-black px-5 py-2 text-white"
      >
        {action.label}
      </button>
    )}

  </div>
 );

}
