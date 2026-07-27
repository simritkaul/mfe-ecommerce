import React from "react";
import "./ProductList.css";

export interface Product {
  id: number;
  name: string;
  price: number;
}

const ProductList = (): React.ReactElement => {
  const products: Product[] = [
    { id: 1, name: "Wireless Headphones", price: 24000 },
    { id: 2, name: "Mechanical Keyboard", price: 8500 },
  ];

  return (
    <div className="products-container">
      <h3 className="products-title">📦 Products MFE (Port 3001)</h3>
      <ul className="products-list">
        {products.map((p) => (
          <li key={p.id} className="product-card">
            <div className="product-name">{p.name}</div>
            <div className="product-price">₹{p.price.toLocaleString()}</div>
            <div className="product-actions">
              <button className="btn-add">Add to cart</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
