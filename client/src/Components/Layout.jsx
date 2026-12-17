// Components/Layout.jsx
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import PageLoader from "./PageLoader";
import Navbar from "./Navbar"
import Footer from "./Footer"

export default function Layout() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<PageLoader label="Loading..." />}>
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
}