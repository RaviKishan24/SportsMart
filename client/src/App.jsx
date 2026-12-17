// src/App.jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { getUserAction } from "./redux/actions/user";
import { getAdminAction } from "./redux/actions/admin";
import PageLoader from "./Components/PageLoader";
import "./App.css";
import PrivateRoute from "./Components/PrivateRoute";
import Layout from "./Components/Layout";
import api from "./config/axiosConfig";


import Home from "./Components/Home";
import Register from "./Components/Register";
import OtpVerification from "./Components/OtpVerification";
import Cart from "./Components/Cart";
import Login from "./Components/Login";
import ProductDetails from "./Components/ProductDetails";
import ProductList from "./Components/ProductList";

import Account from "./Components/User/Account";
import Upload from "./Components/Upload";

import Setting from "./Components/Admin/Setting";
import Customers from "./Components/Admin/Customers";
import Products from "./Components/Admin/Products";
import AdminNavbar from "./Components/Admin/AdminNavbar";
import AdminHome from "./Components/Admin/AdminHome";
import PlaceOrder from "./Components/User/PlaceOrder";
import Passwordchange from "./Components/User/Passwordchange";
import AllCategories from "./Components/AllCategories";

// ---- 5 individual legal / company pages ----
import Privacy from "./Components/footer/Privacy";
import Terms from "./Components/footer/Terms";
import Return from "./Components/footer/Return";
import Shipping from "./Components/footer/Shipping";
import Story from "./Components/footer/Story";

// ---- CategoryRouter handles the 7 brand + sport pages ----
import CategoryRouter from "./Components/footer/CategoryRouter";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/product/:productid", element: <ProductDetails /> },
      { path: "/", element: <Home /> },
      { path: "/Login", element: <Login /> },

      { path: "/Register", element: <Register /> },
      { path: "/otp-verification", element: <OtpVerification /> },
      { path: "/cart", element: <Cart /> },
      { path: "/placeOrder", element: <PlaceOrder /> },
      { path: "/category/:category", element: <ProductList /> },

      { path: "/Account", element: <Account /> },

      { path: "/upload", element: <Upload /> },
      { path: "/changepassword", element: <Passwordchange /> },

      // ---- Legal / Company pages (individual components) ----
      { path: "/our-story", element: <Story /> },
      { path: "/term", element: <Terms /> },
      { path: "/privacy", element: <Privacy /> },
      { path: "/return", element: <Return /> },
      { path: "/shipping", element: <Shipping /> },

      // ---- Brands + Sports (CategoryRouter handles all 7) ----
      { path: "/pumas", element: <CategoryRouter /> },
      { path: "/addidas", element: <CategoryRouter /> },
      { path: "/nike", element: <CategoryRouter /> },
      { path: "/criket", element: <CategoryRouter /> },
      { path: "/foot", element: <CategoryRouter /> },
      { path: "/archery", element: <CategoryRouter /> },
      { path: "/tennis", element: <CategoryRouter /> },

      { path: "/all-categories", element: <AllCategories /> },
    ],
  },
  {
    path: "/admin",
    element: <PrivateRoute role={["admin"]} />,
    children: [
      { path: "", element: <AdminNavbar /> },
      { path: "home", element: <AdminHome /> },
      { path: "setting", element: <Setting /> },
      { path: "customers", element: <Customers /> },
      { path: "products", element: <Products /> },
    ],
  },
]);


function App() {
  const dispatch = useDispatch();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        // 1. Try user session
        const userRes = await api.get("/api/check-auth");
        if (userRes.data?.isAuthenticated) {
          await dispatch(getUserAction());
          localStorage.setItem("role", "user");
          return;
        }

        // 2. Try admin session
        const adminRes = await api.get("/adminApi/check-auth");
        if (adminRes.data?.isAuthenticated) {
          await dispatch(getAdminAction());
          localStorage.setItem("role", "admin");
          return;
        }

        // 3. No session
        localStorage.removeItem("role");
      } catch (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem("role");
      } finally {
        setAuthChecked(true);
      }
    };
    checkAuthentication();
  }, [dispatch]);

if (!authChecked) return <PageLoader label="SportsMart" />;

  return (
    <>
      <Toaster position="top-right" richColors />
      <RouterProvider router={router} />
    </>
  );
}

export default App;