import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, clearCart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="container empty-cart">
        <h2>Tu carrito está vacío</h2>
        <p>Parece que aún no has añadido productos.</p>
        <Link to="/" className="back-link" style={{marginTop: '20px', display: 'inline-block'}}>Explorar Catálogo</Link>
      </div>
    );
  }

  return (
    <div className="container details-container">
      <h1 className="title">Tu Carrito</h1>
      
      <div className="cart-list">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-image" />
            <div className="cart-item-info">
              <h4>{item.title} (x{item.quantity})</h4>
              <p>${(item.price * item.quantity).toFixed(2)}</p>
              <button 
                onClick={() => removeFromCart(item.id)}
                style={{background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold'}}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <div className="cart-actions">
          <button className="clear-btn" onClick={clearCart}>
            Vaciar Carrito
          </button>
          <button className="checkout-btn" onClick={() => alert('¡Compra realizada con éxito!')}>
            Proceder al Pago
          </button>
        </div>
      </div>
    </div>
  );
}