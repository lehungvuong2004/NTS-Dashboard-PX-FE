import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../features/auth/authHook";

export default function AuthLayout() {
  const { hydrate, logout } = useAuth();
  useEffect(() => {
    const restored = hydrate();
    if (restored) {
      logout();
    }
  }, []);
  return <Outlet />;
}