
"use client";

const styles:any={

PENDING:
"bg-yellow-100 text-yellow-700",

CONFIRMED:
"bg-blue-100 text-blue-700",

PAYMENT_PENDING:
"bg-orange-100 text-orange-700",

COMPLETED:
"bg-green-100 text-green-700",

CANCELLED:
"bg-red-100 text-red-700",

};


export default function BookingStatus({
status
}:{
status:string
}){


return (

<span
className={`
rounded-full
px-4
py-2
text-sm
font-bold
${styles[status] || "bg-slate-100 text-slate-700"}
`}
>

{status}

</span>

)

}
