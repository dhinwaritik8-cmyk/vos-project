import api from "@/lib/axios";


export const leadsApi = {


  getAll: async()=>{

    const res =
      await api.get(
        "/leads"
      );

    return res.data;

  },



  getMyLeads: async()=>{

    const res =
      await api.get(
        "/leads/my"
      );

    return res.data;

  },



  getById: async(
    id:string
  )=>{

    const res =
      await api.get(
        `/leads/${id}`
      );

    return res.data;

  },



  updateStatus: async(
    id:string,
    status:string,
  )=>{

    const res =
      await api.patch(
        `/leads/${id}/status`,
        {
          status,
        }
      );


    return res.data;

  },



  assignLead: async(
    id:string,
    agentId:string,
  )=>{

    const res =
      await api.patch(
        `/leads/${id}/assign`,
        {
          agentId,
        }
      );


    return res.data;

  },



  delete: async(
    id:string,
  )=>{


    const res =
      await api.delete(
        `/leads/${id}`
      );


    return res.data;


  },



  convertBooking: async (
    id: string,
    data: {
      userId: string;
      projectId: string;
      plotId: string;
      bookingAmount?: number;
    },
  ) => {

    const res = await api.post(
      `/leads/${id}/convert-booking`,
      data,
    );

    return res.data;
  },

};