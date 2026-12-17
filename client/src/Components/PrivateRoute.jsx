import { Suspense } from "react";
import { Navigate, Outlet } from "react-router-dom";
import PageLoader from "./PageLoader";

function PrivateRoute({ role }) {
  const storedRole = localStorage.getItem("role");

  if (!storedRole || !role.includes(storedRole)) {
    return <Navigate to="/" replace />;
  }

  return (
    <Suspense fallback={<PageLoader label="Loading..." />}>
      <Outlet />
    </Suspense>
  );
}

export default PrivateRoute;