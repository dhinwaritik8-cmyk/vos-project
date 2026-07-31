"use client";
useConvertEnquiry

import {
  useEnquiries,
  useUpdateEnquiryStatus,
 useConvertEnquiry,
} from "../hooks/use-enquiries";


export default function EnquiriesPage(){


  const {
    data=[],
    isLoading,
  } = useEnquiries();

const convert =
  useConvertEnquiry();
  const update =
    useUpdateEnquiryStatus();



  if(isLoading){

    return (
      <div className="p-8">
        Loading enquiries...
      </div>
    );

  }



  return (

    <div className="space-y-6">


      <h1 className="
      text-3xl
      font-black
      ">
        Enquiries
      </h1>


      <div className="
      overflow-hidden
      rounded-2xl
      border
      bg-white
      ">


      <table className="w-full">

      <thead>

      <tr className="border-b">

      <th className="p-4 text-left">
        Name
      </th>

      <th className="p-4 text-left">
        Mobile
      </th>

      <th className="p-4 text-left">
        Project
      </th>
<th className="p-4 text-left">
 Actions
</th>
      <th className="p-4 text-left">
        Status
      </th>

      </tr>

      </thead>


      <tbody>


      {
        data.map((item:any)=>(

        <tr
        key={item.id}
        className="border-b"
        >

        <td className="p-4">
          {item.name}
        </td>

        <td className="p-4">
          {item.mobile}
        </td>

        <td className="p-4">
          {item.project?.name || "-"}
        </td>


        <td className="p-4">

        <select

        value={item.status}

        onChange={(e)=>
          update.mutate({

            id:item.id,

            status:e.target.value,

          })
        }

        className="
        rounded-lg
        border
        p-2
        "

        >

        <option>
          NEW
        </option>

        <option>
          CONTACTED
        </option>

        <option>
          CONVERTED
        </option>

        <option>
          CLOSED
        </option>


        </select>

        </td>


        </tr>

        ))
      }


      </tbody>


      </table>


      </div>


    </div>

  );

}
