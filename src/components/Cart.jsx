import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getTotalPrice 
  } = useCart();
  
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="cart empty-cart">
        <h1>Votre panier est vide</h1>
        <p>Ajoutez des produits pour commencer vos achats !</p>
        <button className="continue-shopping" onClick={() => navigate('/')}>
          ← Continuer vos achats
        </button>
      </div>
    );
  }

  return (
    <div className="cart">
      <h1>Votre Panier</h1>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <div className="cart-item-category">{item.category}</div>
              <div className="cart-item-price">MAD{item.price} × {item.quantity}</div>
            </div>
            
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
              
              <button 
                onClick={() => removeFromCart(item.id)}
                className="remove-btn"
              >
                Supprimer
              </button>
            </div>
            
            <div className="cart-item-total">
              MAD{(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="cart-total">
          <span>Total :</span>
          <span className="total-price">€{getTotalPrice().toFixed(2)}</span>
        </div>
        
        <div className="cart-actions">
          <button className="clear-cart" onClick={clearCart}>
            Vider le panier
          </button>
          <button className="continue-shopping" onClick={() => navigate('/')}>
            ← Continuer vos achats
          </button>
          <button className="checkout-btn">
            Commander (MAD{getTotalPrice().toFixed(2)})
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;