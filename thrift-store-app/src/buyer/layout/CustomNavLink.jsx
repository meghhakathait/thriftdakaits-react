import React from "react";
import { NavLink } from "react-router";
import { DynamicIcon } from "lucide-react/dynamic";

function CustomNavLink({ to, children, icon, className = "" }) {
  return (
    <>
      <NavLink
        end={to === "/"}
        className={({ isActive }) =>
          ` px-3 flex flex-col items-center gap-1.5 ${isActive ? "font-extrabold  text-black" : "font-bold text-mauve-600 relative"} ${className}`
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
