import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Icon from './Icon'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()

  return (
    <header className="header">
      <div className="header-inner">
        <Link className="logo" to="/">
          <img src="/images/logo.webp" width="480" height="144" alt="Fikabaren" />
        </Link>

        <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label="Huvudmeny">
          <NavLink to="/" end onClick={() => setOpen(false)}>Hem</NavLink>
          <NavLink to="/meny" onClick={() => setOpen(false)}>Meny</NavLink>
          <NavLink to="/om-oss" onClick={() => setOpen(false)}>Om oss</NavLink>
          <NavLink to="/kontakt" onClick={() => setOpen(false)}>Kontakt</NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/varukorg" className="cart-link" aria-label={`Varukorg, ${count} varor`}>
            <Icon name="ShoppingBag" size={22} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
          <button className="menu-toggle" type="button" aria-label={open ? 'Stäng menyn' : 'Öppna menyn'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  )
}
