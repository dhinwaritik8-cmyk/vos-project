import { create } from "zustand";
import { persist } from "zustand/middleware";


export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile?: string;
  role: string;
  permissions: string[];
  status?: string;
}


interface AuthState {

  user: AuthUser | null;

  accessToken: string | null;

  refreshToken: string | null;

  isAuthenticated:boolean;

  isLoading:boolean;


  login:(
    user:AuthUser,
    accessToken:string,
    refreshToken:string
  )=>void;


  restore:(
    user:AuthUser,
    accessToken:string,
    refreshToken:string
  )=>void;


  setUser:(user:AuthUser|null)=>void;


  setTokens:(
    accessToken:string,
    refreshToken:string
  )=>void;


  setLoading:(loading:boolean)=>void;


  logout:()=>void;

}



export const useAuthStore =
create<AuthState>()(
persist(
(set) => ({
  user: null,

  accessToken: null,

  refreshToken: null,

  isAuthenticated: false,

  isLoading: true,




login:(
user,
accessToken,
refreshToken
)=>{


set({

user,

accessToken,

refreshToken,

isAuthenticated:true,

isLoading:false,

});


},





restore:(
user,
accessToken,
refreshToken
)=>{


set({

user,

accessToken,

refreshToken,

isAuthenticated:true,

isLoading:false,

});


},





setUser:(user)=>{


set({

user,

isAuthenticated:!!user,

});


},






setTokens:(
accessToken,
refreshToken
)=>{


set({

accessToken,

refreshToken,

});


},






setLoading:(loading)=>{


set({

isLoading:loading

});


},






logout:()=>{

set({

user:null,

accessToken:null,

refreshToken:null,

isAuthenticated:false,

isLoading:false,

});

}


}),

{
  name:"auth-storage",
}

)

);