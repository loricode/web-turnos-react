import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../presentation/store/auth/useAuthStore";

export function ProtectedRoute() {
 /* const { token } = useAuthStore();

  if (!token) {
    return <Navigate to="/login" replace />;
  }*/

  return <Outlet />;
}