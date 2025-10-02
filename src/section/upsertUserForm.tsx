import Button from "@components/Button";
import SvgRecolor from "@components/SVGRecolor";
import { menu1, plusIcon } from "@constant/icon";
import React, { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import {
  useCreateUserMutation,
  useUpdateUserMutation,
} from "@services/modules/user";

import { ApiResponse } from "@interfaces/global";
import type {
  CreateUserReq,
  UpdateUserReq,
  UserEntity
} from "@interfaces/user";
import { Eye, EyeOff } from "lucide-react";

type EntityType = "user" | "staff";
type Mode = "create" | "update";

export interface UpsertProps {
  mode: Mode;
  entity: EntityType;
  initialData?: UserEntity & { isSelf?: boolean };
  onSuccess?: (saved: UserEntity | null) => void;
  onCancel?: () => void;
}

const UpsertUserStaffForm: React.FC<UpsertProps> = ({
  mode,
  entity,
  initialData,
  onSuccess,
  onCancel,
}) => {
  const isUpdate = mode === "update";
  const [createUser, { isLoading: creatingUser }] = useCreateUserMutation();
  const [updateUser, { isLoading: updatingUser }] = useUpdateUserMutation();

  const isSubmitting = creatingUser || updatingUser
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [password, setPassword] = useState<string>("");
  const [nama, setNama] = useState(initialData?.nama ?? "");
  const [posisi, setPosisi] = useState(initialData?.posisi ?? "");
  const [role, setRole] = useState<"admin" | "superadmin">(
    entity === "staff" ? "admin" : (initialData?.role ?? "admin")
  );
  const [showPassword, setShowPassword] = useState(false)

  const title = useMemo(() => {
    const who = entity === "staff" ? "Staff" : "User";
    return isUpdate ? `Update ${who}` : `Tambah ${who}`;
  }, [entity, isUpdate]);


  const onSubmit: React.FormEventHandler = async (e) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Email wajib diisi");
    if (!nama.trim()) return toast.error("Nama wajib diisi");
    if (!posisi.trim()) return toast.error("Posisi wajib diisi");
    if (!isUpdate && !password.trim()) return toast.error("Password wajib diisi");

    try {
      let result: ApiResponse<UserEntity>;

      if (!isUpdate) {
        const payload: CreateUserReq = {
          nama,
          kdUser: posisi,
          role,
          email,
          password,
        };
        result = await createUser(payload).unwrap();
      } else {
        const payload: UpdateUserReq = {
          id: initialData!.id,
          nama: nama || undefined,
          posisi: posisi || undefined,
          role: role || undefined,
          email: email || undefined,
          password: password || undefined,
        };
        result = await updateUser(payload).unwrap();
      }

      if (result?.success) {
        toast.success(isUpdate ? "Berhasil diupdate" : "Berhasil dibuat");
        onSuccess?.(result.data);
      } else {
        toast.error(result?.message || "Gagal menyimpan");
      }
    } catch (err: any) {
      const msg =
        err?.data?.message ||
        err?.data?.error?.message ||
        err?.error ||
        "Terjadi kesalahan";
      toast.error(msg);
    }
  };

  useEffect(() => {
    if (initialData) {
      setEmail(initialData.email)
      setNama(initialData.nama)
      setPosisi(initialData.posisi)
      setRole(initialData.role)
    }
  }, [initialData])
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl p-4 shadow-md border border-gray-100"
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex justify-start items-center gap-2">
          <div className="p-2 rounded-full bg-gradient-to-b from-[#FE9A9B] to-[#5E9CD6]">
            <SvgRecolor svg={menu1} color="#ffffff" height="20" width="20" />
          </div>
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
      </div>

      {/* Nama & Posisi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nama</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            placeholder="Nama lengkap"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Posisi</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            placeholder="Posisi"
            value={posisi}
            onChange={(e) => setPosisi(e.target.value)}
          />
        </div>
      </div>

      {/* Email & Password */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            placeholder="email@contoh.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        {isUpdate ? null :
          <div>
            <label className="block text-sm font-medium mb-1">
              Password {isUpdate && <span className="text-gray-400">(opsional)</span>}
            </label>
            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
                placeholder={isUpdate ? "Kosongkan jika tidak ganti" : "Minimal 6 karakter"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isUpdate ? "new-password" : "current-password"}
              />
              <button
                type="button"
                onClick={() => setShowPassword(s => !s)}
                onMouseDown={(e) => e.preventDefault()}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500"
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                title={showPassword ? "Sembunyikan" : "Tampilkan"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>

            </div>
          </div>
        }
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end mt-6">
        {onCancel && (
          <Button
            title={"Batal"}
            type="button"
            className="bg-white border border-[#5E9CD6] !text-[#5E9CD6] font-semibold"
            disabled={isSubmitting}
            onClick={onCancel}
          />

        )}

        <Button
          leftIcon={<SvgRecolor svg={plusIcon} color="#ffffff" height="20" width="20" />}
          title={isUpdate ? "Simpan Perubahan" : "Simpan"}
          type="submit"
          className="bg-[#5E9CD6] font-semibold"
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
};

export default UpsertUserStaffForm;
