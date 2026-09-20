import React from "react";
import Navbar from "../buyer/components/Navbar";

import { Outlet } from "react-router";
import Container from "../buyer/components/Container";

function BuyerLayout() {
  return (
    <>
      <Navbar />

      <Outlet />
    </>
  );
}

export default BuyerLayout;
