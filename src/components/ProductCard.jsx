import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from './Icon'

export default function ProductCard({ product }) {
  const { add } = useCart()

  return (
    <div className="card">
      <Link to={`/meny/${product.id}`}>
        <img src={product.image} className="card-img" width="1000" height="750" loading="lazy" alt={product.name} />
      </Link>
      <div className="card-body">
        <div className="card-title">{product.name}</div>
        <p className="card-desc">{product.description}</p>
        <div className="card-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button className="btn btn-icon" type="button" aria-label={`Lägg till ${product.name} i varukorgen`} onClick={() => add(product.id)}>
            <Icon name="Plus" size={18} />
          </button>
        </div>
        <Link to={`/meny/${product.id}`} className="read-more">Läs mer</Link>
      </div>
    </div>
  )
}
