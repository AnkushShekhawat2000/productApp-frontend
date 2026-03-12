import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import "./productCard.css";

function ProductCard({ productInfo, onDelete }) {
  const { _id, productName, price, description, productImageUrl, category } =
    productInfo;

  const navigate = useNavigate();
  return (
    <div className="product-card">
      <img src={productImageUrl} alt={productName} />

      <div className="product-content">
        <div className="product-header">
          <h3>{productName}</h3>
          <span className="category">{category}</span>
        </div>

        <p className="description">{description}</p>

        <div className="product-footer">
          <span className="price">₹ {price}</span>

          <div className="product-actions">
            <button
              className="edit-btn"
              onClick={() => navigate(`/products/${_id}`)}
            >
              Edit
            </button>

            <button className="delete-btn" onClick={() => onDelete(_id)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(ProductCard);
