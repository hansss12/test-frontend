import Button from "@components/Button";
import DeleteModal from "@components/modal/DeleteModal";
import { HeaderUser } from "@data/table/User";
import { LoginI } from "@interfaces/login";
import { UserRes } from "@interfaces/user";
import { useDeleteUserMutation, useListUsersQuery } from "@services/modules/user";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { ColoredDots, EmptyState } from "../../assets";
import SuccessModal from "../../components/modal/SuccessModal";
import SvgRecolor from "../../components/SVGRecolor";
import { Table } from "../../components/Table";
import { menu1, plusIcon } from "../../constant/icon";
import { createUserPage } from "./form/create.page";

export const userPath = "/user";
const UserPage = () => {
  const navigate = useNavigate()
  const { data, refetch } = useListUsersQuery()
  const [modal, setModal] = useState({ success: false, delete: false });
  const [selectedId, setSelectedId] = useState<number>()
  const toggleModal = (key: "success" | "delete") => {
    setModal((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  const [deleteUser] = useDeleteUserMutation()
  const handleDelete = async () => {
    try {
      const res = await deleteUser(selectedId!).unwrap();
      if (res.success) {
        toggleModal("delete");
        refetch();
        setTimeout(() => {
          toggleModal("success");
        }, 350);
      }
    } catch (error) {
      const errorApi = error as { status: number; data: LoginI };
      if (errorApi.data.error.message) {
        toast.error(errorApi.data.error.message);
      } else {
        toast.error("Error create project");
      }
    }
  };

  const toDetail = (id: number) => {
    navigate(`/user/${id}`)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full bg-white rounded-2xl relative p-4">
        <img src={ColoredDots} className="w-[80px] absolute right-2 top-2" />
        <div className="flex justify-start items-center gap-2">
          <div className="p-2 rounded-full bg-gradient-to-b from-[#FE9A9B] to-[#5E9CD6]">
            <SvgRecolor svg={menu1} color="#ffffff" height="20" width="20" />
          </div>
          <h1 className="text-xl font-bold">List User</h1>
        </div>
        <div className="flex w-full justify-end">
          <div className="w-fit mt-2">
            <Button
              leftIcon={
                <SvgRecolor
                  svg={plusIcon}
                  color="#ffffff"
                  height="20"
                  width="20"
                />
              }
              onClick={() => { navigate(createUserPage) }}
              title="Tambah User"
              type="submit"
              className="bg-[#5E9CD6] font-semibold"
            />
          </div>
        </div>
        {data !== undefined ? (
          <div className="col-span-1 mt-5">
            <div className="flex flex-col mt-5">
              <div className="overflow-x-auto">
                <div className="align-middle inline-block min-w-full">
                  <div className="overflow-hidden shadow-2xl rounded-s-lg bg-white">
                    <Table<UserRes>
                      columns={HeaderUser(toggleModal, setSelectedId, toDetail)}
                      data={data.data}
                      loading={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center mt-5">
            <img src={EmptyState} className="w-[350px]" />
            <h3 className="text-lg font-semibold mt-4">
              Proyek tidak tersedia
            </h3>
            <p className="text-base">saat ini masih belum tersedia projek</p>
          </div>
        )}
        <SuccessModal
          isOpen={modal.success}
          onClose={() => toggleModal("success")}
          title={"Delete Berhasil"}
          subtitle={
            "User sudah berhasil di hapus"
          }
        />
        <DeleteModal
          isOpen={modal.delete}
          onClose={() => toggleModal("delete")}
          title="Konfirmasi Hapus User"
          subtitle="Apakah Anda yakin ingin menghapus user ini?"
          onConfirm={() => {
            void handleDelete();
          }}
        />
      </div>
    </div>
  );
};

export default UserPage;
