import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/authHook";

export default function AuthLayout() {
  const navigate = useNavigate();
  const { hydrate } = useAuth();
  useEffect(() => {
    const restored = hydrate();
    if (restored) {
      navigate("/", { replace: true });
    }
  }, []);
  return <Outlet />;
}