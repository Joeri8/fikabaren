import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from '../components/Icon'

export default function Cart() {
  const { items, setQty, remove, total, clear } = useCart()
  const [ordered, setOrdered] = useState(false)

  if (ordered) {
    return (
      <div className="page">
        <h1 className="page-title">Tack för din beställning!</h1>
        <p>Din fika är redo att hämtas i kassan om ca 10 minuter.</p>
        <Link to="/">Till startsidan</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page-title">Varukorg</h1>
      {items.length === 0 ? (
        <p>
          Varukorgen är tom. <Link to="/meny">Till menyn</Link>
        </p>
      ) : (
        <>
          <div className="cart">
            {items.map(({ id, qty, product }) => (
              <div key={id} className="cart-row">
                <img src={product.image} className="cart-img" width="1000" height="750" alt={product.name} />
                <div className="cart-name">{product.name}</div>
                <div className="qty">
                  <button className="btn btn-icon" type="button" aria-label={`Minska antal ${product.name}`} onClick={() => setQty(id, qty - 1)}><Icon name="Minus" size={16} /></button>
                  <span>{qty}</span>
                  <button className="btn btn-icon" type="button" aria-label={`Öka antal ${product.name}`} onClick={() => setQty(id, qty + 1)}><Icon name="Plus" size={16} /></button>
                </div>
                <div className="price">{formatPrice(qty * product.price)}</div>
                <button className="remove" type="button" aria-label={`Ta bort ${product.name}`} onClick={() => remove(id)}><Icon name="Trash2" size={18} /></button>
              </div>
            ))}
          </div>
          <div className="cart-total">
            Totalt: <span className="price big">{formatPrice(total)}</span>
          </div>
          <button className="btn btn-primary" type="button" onClick={() => { clear(); setOrdered(true) }}>Beställ för upphämtning</button>
        </>
      )}
    </div>
  )
}
