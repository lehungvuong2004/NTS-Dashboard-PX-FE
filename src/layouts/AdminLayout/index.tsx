import { useEffect } from "react";
import { useAuth } from "../../features/auth/authHook";
import { useNavigate, Outlet } from "react-router-dom";
import AdminHeader from "../../components/AdminHeader";
import AdminSidebar from "../../components/AdminSidebar";

export default function AdminLayout() {
  const navigate = useNavigate();
  const { isAuthenticated, hydrate } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      const restored = hydrate();
      if (!restored) {
        navigate("/login", { replace: true });
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1">
          <AdminHeader />
          <Outlet />
        </div>
      </div>
    </div>
  );
}