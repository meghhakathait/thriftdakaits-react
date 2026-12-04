import { Outlet } from "react-router";
import Navbar from "../buyer/components/layout/Navbar";

function BuyerLayout() {
  return (
    <>
      <Navbar />

      <Outlet />
    </>
  );
}

export default BuyerLayout;
