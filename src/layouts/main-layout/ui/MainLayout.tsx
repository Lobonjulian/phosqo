import { Header } from "@/widgets/header/ui/Header";
import { Footer } from "@/widgets/site-footer/ui/Footer";
import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
