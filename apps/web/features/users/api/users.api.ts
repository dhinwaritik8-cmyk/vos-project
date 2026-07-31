import { get, patch, post, del } from "@/lib/request";
import type {
  User,
  UserDetails,
  UpdateUserStatusDto,
} from "../types";

export function getUsers(
  params?: {
    role?: string;
    status?: string;
  }
) {

  const query =
    new URLSearchParams(
      params as Record<string,string>
    ).toString();

  return get<User[]>(
    query
      ? `/users?${query}`
      : "/users"
  );

}

export function getUser(id: string) {
  return get<UserDetails>(`/users/${id}`);
}

export function updateUserStatus(
  id: string,
  body: UpdateUserStatusDto,
) {
  return patch<User>(`/users/${id}/status`, body);
}

export function createUser(
 body:{
  firstName:string;
  lastName?:string;
  email:string;
  mobile?:string;
  password:string;
 }
){

 return post<User>(
  "/users",
  body
 );

}


export function updateUser(
 id:string,
 body:any
){

 return patch<User>(
  `/users/${id}`,
  body
 );

}


export function deleteUser(
 id:string
){

 return del<User>(
  `/users/${id}`
 );

}

