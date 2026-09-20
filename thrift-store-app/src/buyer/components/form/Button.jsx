import React from "react";

const Button = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={`bg-amber-400 text-white py-2 px-3 rounded-md hover:bg-amber-500 transition duration-200 text-sm ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
