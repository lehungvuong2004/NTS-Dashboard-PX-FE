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
      <div className="h-[calc(100vh-5.3rem)] md:h-[calc(100vh-4.625rem-4rem-1px)] overflow-y-auto">
        <main className="px-4 md:px-8 py-4 md:py-6 grow">
          <Outlet />
        </main>
      </div>
      <Footer />
      {getCurrentInfo().maDonVi !== 'xahoahoi' && <IKnowPopup />}
      
    </div>
  );
}