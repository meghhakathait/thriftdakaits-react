import React from "react";
import H1 from "./common/H1";

const Products = ({ products }) => {
  return (
        <div className="w-screen justify-items-center mt-7">
          <H1>Men Collection</H1>
          <div className="grid grid-cols-4 gap-2">
            {products.map((product) => (
              <div className="  border  p-4 w-70 h-120 " key={product.id}>
                <p className=" font-bold">{product.title}</p>
                <p className="line-clamp-3">{product.description}</p>
                <h4>{product.price}</h4>
              </div>
            ))}
          </div>
        </div>
  
  );
};

export default Products;
