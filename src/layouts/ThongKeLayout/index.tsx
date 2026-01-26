import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loading from "../../components/Loading";

export default function ThongKeLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Loading />
      <Header />
      <main className="pl-6 pr-6 md:pl-8 md:pr-8 py-6 grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}