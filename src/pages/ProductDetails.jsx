import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar el producto');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) return <div className="state-message">Cargando detalles...</div>;
  if (error) return <div className="state-message error-text">{error}</div>;
  if (!product) return <div className="state-message">Producto no encontrado</div>;

  return (
    <div className="container details-container">
      <Link to="/" className="back-link">← Volver al Catálogo</Link>
      <div className="product-layout">
        <img src={product.image} alt={product.title} className="details-image" />
        <div className="details-info">
          <h2>{product.title}</h2>
          <span className="category-badge">{product.category}</span>
          <p className="description">{product.description}</p>
          <div className="price">${product.price.toFixed(2)}</div>
          <button 
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            Añadir al Carrito
          </button>
        </div>
      </div>
    </div>
  );
}