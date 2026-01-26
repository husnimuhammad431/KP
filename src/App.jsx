import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "@/layout/Layout";

// Pages
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Categories from "@/pages/Categories";
import Portfolio from "@/pages/Portofolio";
import Contact from "@/pages/Contact";
import Chat from "@/pages/Chat";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout currentPageName="Home">
              <Home />
            </Layout>
          }
        />

        <Route
          path="/about"
          element={
            <Layout currentPageName="About">
              <About />
            </Layout>
          }
        />

        <Route
          path="/services"
          element={
            <Layout currentPageName="Services">
              <Services />
            </Layout>
          }
        />

        <Route
          path="/categories"
          element={
            <Layout currentPageName="Categories">
              <Categories />
            </Layout>
          }
        />

        <Route
          path="/portfolio"
          element={
            <Layout currentPageName="Portfolio">
              <Portfolio />
            </Layout>
          }
        />

        <Route
          path="/contact"
          element={
            <Layout currentPageName="Contact">
              <Contact />
            </Layout>
          }
        />

        <Route
          path="/chat"
          element={<Chat />}
        />
      </Routes>
    </BrowserRouter>
  );
}


