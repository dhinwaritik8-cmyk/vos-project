import api from "@/lib/axios";


export const siteVisitsApi = {


  create: async(data:{
    leadId:string;
    scheduledAt:string;
    agentId?:string;
    notes?:string;
  })=>{

    const res =
      await api.post(
        "/site-visits",
        data
      );

    return res.data;

  },



  getByLead: async(
    leadId:string
  )=>{

    const res =
      await api.get(
        `/site-visits/lead/${leadId}`
      );

    return res.data;

  },



  updateStatus: async(
    id:string,
    status:string
  )=>{

    const res =
      await api.patch(
        `/site-visits/${id}/status`,
        {
          status,
        }
      );

    return res.data;

  },



  delete: async(
    id:string
  )=>{

    const res =
      await api.delete(
        `/site-visits/${id}`
      );

    return res.data;

  },


};