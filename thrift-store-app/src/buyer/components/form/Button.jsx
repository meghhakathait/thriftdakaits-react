import React from "react";

const Button = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={`bg-[#45513D] text-white p-4 rounded-md hover:bg-[#89977A] transition duration-200 text-md font-semibold font-sans ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
