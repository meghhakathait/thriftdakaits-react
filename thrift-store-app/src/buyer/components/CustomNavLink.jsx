import React from "react";
import { NavLink } from "react-router";
import { DynamicIcon } from "lucide-react/dynamic";

function CustomNavLink({ to, children, icon }) {
  return (
    <>
      <NavLink
        end
        className={({ isActive }) =>
          `py-3 px-3 flex items-center gap-1.5 ${isActive ? "font-extrabold text-black" : "font-bold text-mauve-600 relative"}`
        }
        to={to}
      >
        {icon && <DynamicIcon name={icon} />}
        {children}
      </NavLink>
    </>
  );
}

export default CustomNavLink;
