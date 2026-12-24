import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-page">
      <Header />
      <main className="container-page flex-1 py-4 sm:py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
