import { Outlet } from "react-router";
import Navbar from "../admin/components/layout/Navbar";

function AdminLayout() {
  return (
    <>
      <Navbar />

      <Outlet />
    </>
  );
}

export default AdminLayout;
