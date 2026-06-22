import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { LoginPage } from "../containers/LoginPage/LoginPage";
import { DashboardPage } from "../containers/DashboardPage/DashboardPage";
import { ProfilePage } from "../containers/ProfilePage/ProfilePage";
import { ProtectedRoute, PublicOnlyRoute } from "./ProtectedRoute";
import { ROUTES } from "../utils/constants";

const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: (
      <PublicOnlyRoute>
        <LoginPage />
      </PublicOnlyRoute>
    ),
  },
  {
    path: ROUTES.DASHBOARD,
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.PROFILE,
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <Navigate to={ROUTES.LOGIN} replace />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}