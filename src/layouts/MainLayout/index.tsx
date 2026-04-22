import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import IKnowPopup from "../../components/IKnowPopup";
import { useAuth } from "../../features/auth/authHook";
import { useEffect } from "react";
import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function MainLayout() {
  const { hydrate, logout } = useAuth();
  useEffect(() => {
    const restored = hydrate();
    if (!restored) {
      logout();
    }
  }, []);
  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="h-screen md:h-[calc(100vh-4.625rem-4rem-1px)] overflow-y-auto pb-48 md:pb-0">
        <Outlet />
      </div>
      <Footer />
      {getCurrentInfo().isUsedIKnow && <IKnowPopup />}
      
    </div>
  );
}