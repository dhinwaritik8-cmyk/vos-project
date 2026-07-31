import {
  useAuthStore,
} from "@/store/auth.store";



export function hasPermission(
permission:string
){

const user =
useAuthStore.getState().user;


return user?.permissions?.includes(
permission
) || user?.role === "SUPER_ADMIN";


}