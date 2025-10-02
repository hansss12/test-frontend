export interface UserEntity {
  id: number;
  nama: string;
  posisi: string;
  role: "superadmin" | "admin";
  email: string;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
  isSelf: boolean;
}
export interface UserRes {
  id: number;
  nama: string;
  kdUser: string;
  username: string;
  hakakses: string;
  kdklinik: string;
  kdcabang: string;
  createdAt: string;
  updatedAt: string;
  isSelf: boolean;
}

export interface CreateUserReq {
  id: number;
  nama: string;
  kdUser: string;
  username: string;
  hakakses: string;
  kdklinik: string;
  kdcabang: string;
  password: string;
}
export interface UpdateUserReq {
  id: number;
  nama: string;
  kdUser: string;
  username: string;
  hakakses: string;
  kdklinik: string;
  kdcabang: string;
  password: string;
}

export interface CreateStaffReq {
  nama: string;
  posisi: string;
  email: string;
  password: string;
  photo: File;
}

export interface UpdateStaffReq {
  id: number;
  nama?: string;
  posisi?: string;
  email?: string;
  password?: string;
  photo?: File;
}
