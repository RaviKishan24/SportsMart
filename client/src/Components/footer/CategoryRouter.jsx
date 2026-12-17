  import { useLocation, Navigate } from "react-router-dom";
  import CategoryProducts from "./CategoryProducts";
  import {
    pumaData,
    adidasData,
    nikeData,
    cricketData,
    footballData,
    archeryData,
    tennisData,
  } from "../footer/data/categoryData";

  const CATEGORY_MAP = {
    "/pumas": pumaData,
    "/addidas": adidasData,
    "/nike": nikeData,
    "/criket": cricketData,
    "/foot": footballData,
    "/archery": archeryData,
    "/tennis": tennisData,
  };

  function CategoryRouter() {
    const { pathname } = useLocation();

    const key = pathname.replace(/\/+$/, "").toLowerCase();
    const data = CATEGORY_MAP[key];

    if (!data) {
      return <Navigate to="/" replace />;
    }

    return <CategoryProducts {...data} />;
  }

  export default CategoryRouter;