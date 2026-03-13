import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { editProduct, getProductById } from "../../network/api";

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [productData, setProductData] = useState({
    productName: "",
    price: "",
    category: "",
    description: "",
    productImageUrl: "",
  });

  const [loading, setLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState("init");

  useEffect(() => {
    (async () => {
      setApiStatus("pending");
      const { success, data } = await getProductById(id);
      if (success) {
        setProductData(data);
        setApiStatus("success");
      } else {
        setApiStatus("error");
      }
      setLoading(false);
    })();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiStatus("pending");

    const payload = {
      ...productData,
      price: Number(productData.price),
    };

    const { success } = await editProduct(id, payload);

    if (success) {
      setApiStatus("success");
      alert("Product updated successfully!");
      navigate("/products");
    } else {
      setApiStatus("error");
      alert("Something went wrong while updating!");
    }
  };

  if (loading || apiStatus === "pending") return <p>Loading...</p>;
  if (apiStatus === "error") return <p>Failed to load product data.</p>;

  return (
    <>
      <h2 style={{ textAlign: "center" }}>Edit Product Page</h2>
      <div className="form-container">
        <form onSubmit={handleSubmit} className="edit-product-form">
          <label>Product Name</label>
          <input
            name="productName"
            required
            placeholder="Product Name"
            value={productData.productName}
            onChange={handleChange}
          />
          <br />

          <label>Category</label>
          <input
            name="category"
            required
            placeholder="Category"
            value={productData.category}
            onChange={handleChange}
          />
          <br />

          <label>Price</label>
          <input
            name="price"
            type="number"
            required
            placeholder="Price"
            value={productData.price}
            onChange={handleChange}
          />
          <br />

          <label>Description</label>
          <input
            name="description"
            placeholder="Description"
            value={productData.description}
            onChange={handleChange}
          />
          <br />

          <label>Product Image URL</label>
          <input
            name="productImageUrl"
            placeholder="Image URL"
            value={productData.productImageUrl}
            onChange={handleChange}
          />
          <br />

          <button type="submit">Update Product</button>
        </form>
      </div>
    </>
  );
};

export default EditProductPage;
