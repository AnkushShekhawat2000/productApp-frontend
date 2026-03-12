import { useNavigate } from "react-router-dom";
import { addProduct } from "../../network/api";

const AddProduct = () => {
  const navigate = useNavigate();

  const handleAddProduct = async (e) => {
    e.preventDefault();

    const productData = {
      productName: e.target.productName.value,
      price: Number(e.target.price.value),
      category: e.target.category.value,
      description: e.target.description.value,
      productImageUrl: e.target.productImageUrl.value,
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
      <h2>Add Product Page</h2>
      <div className="form-container">
        <form onSubmit={handleAddProduct}>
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
          <textarea name="description" required placeholder="Description" />
          <br />

          <label>Product Image URL</label>
          <input name="productImageUrl" required placeholder="Image URL" />
          <br />

          <button type="submit">Add Product</button>
        </form>
      </div>
    </>
  );
};

export default AddProduct;
