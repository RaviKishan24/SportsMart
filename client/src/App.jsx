
import { lazy,useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Toaster } from "sonner";
import { getUserAction } from "./redux/actions/user";
import { getAdminAction } from "./redux/actions/admin";
import PageLoader from "./Components/PageLoader";
import PrivateRoute from "./Components/PrivateRoute";
import Layout from "./Components/Layout";
import api from "./config/axiosConfig";
import "./App.css";

// ---- Lazy-loaded pages: each becomes its own JS file ----
const Home = lazy(() => import("./Components/Home"));
const Register = lazy(() => import("./Components/Register"));
const OtpVerification = lazy(() => import("./Components/OtpVerification"));
const Cart = lazy(() => import("./Components/Cart"));
const Login = lazy(() => import("./Components/Login"));
const ProductDetails = lazy(() => import("./Components/ProductDetails"));
const ProductList = lazy(() => import("./Components/ProductList"));
const AllCategories = lazy(() => import("./Components/AllCategories"));
const Upload = lazy(() => import("./Components/Upload"));

const Account = lazy(() => import("./Components/User/Account"));
const PlaceOrder = lazy(() => import("./Components/User/PlaceOrder"));
const Passwordchange = lazy(() => import("./Components/User/Passwordchange"));

const Setting = lazy(() => import("./Components/Admin/Setting"));
const Customers = lazy(() => import("./Components/Admin/Customers"));
const Products = lazy(() => import("./Components/Admin/Products"));
const AdminNavbar = lazy(() => import("./Components/Admin/AdminNavbar"));
const AdminHome = lazy(() => import("./Components/Admin/AdminHome"));

const Privacy = lazy(() => import("./Components/footer/Privacy"));
const Terms = lazy(() => import("./Components/footer/Terms"));
const Return = lazy(() => import("./Components/footer/Return"));
const Shipping = lazy(() => import("./Components/footer/Shipping"));
const Story = lazy(() => import("./Components/footer/Story"));
const CategoryRouter = lazy(() => import("./Components/footer/CategoryRouter"));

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
    const [userRes, adminRes] = await Promise.allSettled([
      api.get("/api/check-auth"),
      api.get("/adminApi/check-auth"),
    ]);

    if (userRes.status === "fulfilled" && userRes.value.data?.isAuthenticated) {
      await dispatch(getUserAction());
      localStorage.setItem("role", "user");
      return;
    }
    if (adminRes.status === "fulfilled" && adminRes.value.data?.isAuthenticated) {
      await dispatch(getAdminAction());
      localStorage.setItem("role", "admin");
      return;
    }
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