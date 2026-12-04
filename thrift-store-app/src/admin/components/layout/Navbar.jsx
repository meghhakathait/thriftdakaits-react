import React from "react";
import Container from "./Container";
import CustomNavLink from "../../../buyer/components/layout/CustomNavLink";




function Navbar() {
  return (
    <div className="bg-transparent">
      <Container>
        <div className="flex items-center justify-between">
          <div className="pl-6">Thrift store</div>
          <div className="flex items-center">
            <CustomNavLink to="/admin">Dashboard</CustomNavLink>
            <CustomNavLink to="/admin/manage">Manage Products</CustomNavLink>
            <CustomNavLink to="/admin/add">Add Products</CustomNavLink>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Navbar;
