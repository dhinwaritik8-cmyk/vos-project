export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  role: string;
  status: string;
}

export interface UserDetails extends User {
  createdAt: string;
}

export interface UpdateUserStatusDto {
  status: string;
}