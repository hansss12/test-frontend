import CreateUserPage, { createUserPage } from "@pages/user/form/create.page";
import UpdateUserPage, { updateUserPage } from "@pages/user/form/update.page";
import UserPage, { userPath } from "@pages/user/index.page";
import { Navigate, RouteObject } from "react-router";
import DashboardLayout from "../_layouts/dashboard.layout";
import LoggedInRoute from "../_utils/logged-in-route";
import LoginPage, { LoginPath } from "../pages/login/login.page";

const routeConfig: RouteObject[] = [
  {
    path: "",
    element:
      <LoggedInRoute>
        <DashboardLayout />
      </LoggedInRoute>,
    children: [
      {
        index: true,
        element: <Navigate to={userPath} replace />
      },
      { path: userPath, element: <UserPage /> },
      { path: createUserPage, element: <CreateUserPage /> },
      { path: updateUserPage, element: <UpdateUserPage /> },
      { path: "not-found", element: <>Page Not Found</> },
      { path: "*", element: <Navigate to="/not-found" /> },
    ],
  },
  {
    path: LoginPath,
    element: <LoginPage />
  },
  {
    path: "*", element: <Navigate to={LoginPath} />
  }
];

export { routeConfig };

