import React, { useEffect, useState } from "react";
import { deleteProduct, getAllProducts } from "../../network/api";
import ProductCard from "./ProductCard";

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
    <div className="product-cards">
      {products.map((product) => (
        <ProductCard
          productInfo={product}
          key={product._id}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default ProductListPage;
