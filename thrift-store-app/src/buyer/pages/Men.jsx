import React, { useState } from "react";
import Products from "../components/Products";

const Men = () => {
  const [products, setProducts] = useState([]);
  const getProducts = async () => {
    const response = await fetch("https://fakestoreapi.com/products", {
      method: "GET",
    });
    console.log(response);

    const data = await response.json();
    console.log(data);
    setProducts(data);
  };
  getProducts();

  return (

    
    <div>
      <Products products={products} />
    </div>
  );
};

export default Men;
