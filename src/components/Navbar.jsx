import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useContext(CartContext);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">TechStore</Link>
      <div className="nav-links">
        <Link to="/" className="nav-link">Catálogo</Link>
        <Link to="/cart" className="nav-link">
          🛒 Carrito {totalItems > 0 && <span style={{backgroundColor: '#ef4444', color: 'white', borderRadius: '50%', padding: '2px 8px', fontSize: '0.8rem', marginLeft: '5px'}}>{totalItems}</span>}
        </Link>
      </div>
    </nav>
  );
}