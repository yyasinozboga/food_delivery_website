import React from "react";
import { useLocation } from "react-router";
import Header from "../header";
import Navbar from "../navbar";
import Footer from "../footer";

type LayoutProps = {
  children: React.ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const showHeaderFooter =
    location.pathname === "/" ||
    location.pathname === "/orders" ||
    location.pathname.startsWith("/restaurants/");

  return (
    <>
      {showHeaderFooter && (
        <>
          <Header /> <Navbar />
        </>
      )}
      {children}
      {showHeaderFooter && <Footer />}
    </>
  );
};

export default Layout;
