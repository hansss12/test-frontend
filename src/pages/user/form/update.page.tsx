import { FullPageLoader } from "@components/Loader";
import UpsertUserStaffForm from "@section/upsertUserForm";
import { useGetUserByIdQuery } from "@services/modules/user";
import { useNavigate, useParams } from "react-router";
import { userPath } from "../index.page";
export const updateUserPage = "/user/:id"

export default function UpdateUserPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data, isLoading } = useGetUserByIdQuery(Number(id)!);

  return (
    <div className="p-4">
      <FullPageLoader visible={isLoading} text="memuat..." />
      <UpsertUserStaffForm
        mode="update"
        entity="user"
        initialData={data?.data}
        onSuccess={() => { navigate(userPath) }}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}
