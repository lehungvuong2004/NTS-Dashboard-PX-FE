import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";


export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="h-[calc(100vh-4.625rem-4rem-1px)] overflow-y-auto">
        <main className="px-8 py-6 grow">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}