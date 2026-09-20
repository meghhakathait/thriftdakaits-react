import React from "react";

const CustomInput = ({ label, type, icon, name, placeholder, ...props }) => {
  return (
    <>
      <label>{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-2 ">{icon}</div>
        <input
          type={type ? type : "text"}
          name={name}
          placeholder={placeholder}
          className="w-full h-10 outline-none border border-mauve-200 rounded-md
      p-3 "
          {...props}
        />
      </div>
    </>
  );
};

export default CustomInput;
