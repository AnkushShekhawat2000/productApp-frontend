import { useNavigate } from "react-router-dom";
import { addProduct } from "../../network/api";
import { useState } from "react";

const AddProduct = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleAddProduct = async (e) => {
    e.preventDefault();

    const productName = e.target.productName.value.trim();
    const price = Number(e.target.price.value.trim());
    const category = e.target.category.value.trim();
    const description = e.target.description.value.trim();
    const productImageUrl = e.target.productImageUrl.value.trim();

    if (
      !productName ||
      !price ||
      !category ||
      !description ||
      !productImageUrl
    ) {
      setError("All fields are required.");
      return;
    }

    const productData = {
      productName,
      price,
      category,
      description,
      productImageUrl,
    };

    const { success } = await addProduct(productData);

    if (success) {
      alert("Product added successfully!");
      navigate("/products");
    } else {
      alert("Failed to add product");
    }
  };

  return (
    <>
      <h2 style={{ textAlign: "center" }}>Add Product Page</h2>
      <div className="form-container">
        <form onSubmit={handleAddProduct}>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <label>Product Name</label>
          <input name="productName" required placeholder="Product Name" />
          <br />

          <label>Price</label>
          <input type="number" name="price" required placeholder="Price" />
          <br />

          <label>Category</label>
          <input name="category" required placeholder="Category" />
          <br />

          <label>Description</label>
          <input name="description" placeholder="Description" />
          <br />

          <label>Product Image URL</label>
          <input name="productImageUrl" placeholder="Image URL" />
          <br />

          <button type="submit">Add Product</button>
        </form>
      </div>
    </>
  );
};

export default AddProduct;
