import React from "react";
import Navbar from "../admin/components/Navbar";
import Container from "../admin/components/Container";
import { Outlet } from "react-router";

function AdminLayout() {
  return (
    <>
      <Navbar />

      <Outlet />
    </>
  );
}

export default AdminLayout;
