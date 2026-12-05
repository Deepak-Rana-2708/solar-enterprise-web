import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen flex flex-col bg-[#17251D] text-white">
      <Navbar page={page} setPage={setPage} />
      <main className="flex-1">
        {page === "home" && <HomePage setPage={setPage} />}
        {page === "products" && <ProductsPage setPage={setPage} />}
        {page === "services" && <ServicesPage setPage={setPage} />}
        {page === "projects" && <ProjectsPage />}
        {page === "contact" && <ContactPage />}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}