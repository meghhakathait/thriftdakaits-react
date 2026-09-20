import React from "react";
import { NavLink } from "react-router";
import { DynamicIcon } from "lucide-react/dynamic";

function CustomNavLink({ to, children, icon }) {
  return (
    <>
      <NavLink
        end
        className={({ isActive }) =>
          `py-3 px-3 ${isActive ? "text-black" : "text-black"}`
        }
        to={to}
      >
        <DynamicIcon name={icon} />
        {children}
      </NavLink>
    </>
  );
}

export default CustomNavLink;
