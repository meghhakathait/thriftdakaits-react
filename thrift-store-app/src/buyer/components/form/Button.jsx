import React from "react";

const Button = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={`bg-amber-400 text-black p-4 rounded-md hover:bg-amber-500 transition duration-200 text-md font-semibold ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
