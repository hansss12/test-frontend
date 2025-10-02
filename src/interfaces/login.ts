export interface User {
  id: string;
  email: string;
  username: string;
  role: string;
}

export interface LoginReqI {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginI {
  success: boolean;
  response_code: number;
  error: Error;
  data: DataLogin;
}

interface Error {
  request_id: string;
  status_name: string;
  path: string;
  method: string;
  timestamp: string;
  message: string;
}

interface DataLogin {
  token: string;
  user: Profile;
}

export interface Profile {
  id: number;
  nama: string;
  posisi: string;
  role: string;
  email: string;
  photoUrl: any;
}
export interface MenusI {
  id: number;
  name: string;
  children?: Children[];
  path?: string;
}

export interface Children {
  id: number;
  name: string;
  path?: string;
  parentId: number;
}
