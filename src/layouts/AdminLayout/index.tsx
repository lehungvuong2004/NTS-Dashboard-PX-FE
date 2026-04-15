import { useEffect, useState } from "react";
import { useAuth, useIsAuthenticatedSelector } from "../../features/auth/authHook";
import { Outlet } from "react-router-dom";
import AdminHeader from "../../components/AdminHeader";
import AdminSidebar from "../../components/AdminSidebar";

export default function AdminLayout() {
  const { hydrate, logout } = useAuth();
  const isAuthenticated = useIsAuthenticatedSelector();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      const restored = hydrate();
      if (!restored) {
        logout();
      }
    }
    setIsReady(true)
  }, []);

  if (!isReady) return <></>;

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