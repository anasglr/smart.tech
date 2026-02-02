import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-category">{product.category}</div>
        <div className="product-price">MAD{product.price}</div>
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
           Ajouter au panier
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;