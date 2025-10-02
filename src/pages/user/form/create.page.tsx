import UpsertUserStaffForm from "@section/upsertUserForm";
import { useNavigate } from "react-router";
import { userPath } from "../index.page";
export const createUserPage = "/user/create"

export default function CreateUserPage() {
  const navigate = useNavigate()
  return (
    <div className="p-4">
      <UpsertUserStaffForm
        mode="create"
        entity="user"
        onSuccess={() => {
          navigate(userPath)
        }}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}
