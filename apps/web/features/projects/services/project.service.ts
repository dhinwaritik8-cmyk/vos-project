import { api } from "@/lib/axios";

import {
  Project,
  CreateProjectPayload,
} from "../types/project.types";


export const projectService = {


  async getAll(): Promise<Project[]> {

    const { data } = await api.get(
      "/projects"
    );

    return data;

  },



  async getOne(
    id: string
  ): Promise<Project> {

    const { data } = await api.get(
      `/projects/${id}`
    );

    return data;

  },



  async create(
    payload: CreateProjectPayload
  ): Promise<Project> {

    const { data } = await api.post(
      "/projects",
      payload
    );

    return data;

  },



  async update(
    id: string,
    payload: Partial<CreateProjectPayload>
  ): Promise<Project> {

    const { data } = await api.patch(
      `/projects/${id}`,
      payload
    );

    return data;

  },



  async updateInventory(
    id: string
  ): Promise<Project> {

    const { data } = await api.patch(
      `/projects/${id}/inventory`
    );

    return data;

  },



  async delete(
    id: string
  ) {

    const { data } = await api.delete(
      `/projects/${id}`
    );

    return data;

  },


};