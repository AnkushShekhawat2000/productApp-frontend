import React, { useEffect, useState } from "react";
import { deleteProduct, getAllProducts } from "../../network/api";
import ProductCard from "./ProductCard";
import { NavLink } from "react-router-dom";
import "./productlist.css";
const ProductListPage = () => {
  const [products, setProducts] = useState(null);
  const [apiStatus, setApiStatus] = useState("init");

  useEffect(() => {
    (async function () {
      setApiStatus("pending");

      const { success, data } = await getAllProducts();
      console.log(data, success);

      if (success) {
        setApiStatus("success");
        setProducts(data);
      } else {
        setApiStatus("error");
      }
    })();
  }, []);

  const handleDelete = async (id) => {
    const { success } = await deleteProduct(id);

    if (success) {
      setProducts(products.filter((p) => p._id !== id));
    }
  };

  if (apiStatus === "error") return <b>Something went wrong</b>;

  if (apiStatus === "init" || apiStatus === "pending") return <p>Loading...</p>;
  

  return (
    <div className="main-container">
        <nav className="header">
          <NavLink to="/addProduct" className="link">Add Product</NavLink>
        </nav>
         <div className="product-cards">
        {products ? (
          products.map((product) => (
            <ProductCard
              key={product._id}
              productInfo={product}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
  
    </div>
    
  );
};

export default ProductListPage;
