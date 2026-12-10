import { useState } from 'react'
import Icon from './Icon'

const links = [
  { href: '#categorias', label: 'Categorías' },
  { href: '#productos', label: 'Productos' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#contacto', label: 'Contacto' },
]

function Navbar({ cartCount }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#inicio" className="logo">
          Nova<span>Store</span>
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button type="button" className="icon-btn cart" aria-label="Carrito">
            <Icon name="cart" size={20} />
            {cartCount > 0 && <span className="cart__badge">{cartCount}</span>}
          </button>
          <button
            type="button"
            className="icon-btn navbar__toggle"
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
