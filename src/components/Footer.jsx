const columns = [
  { title: 'Tienda', links: ['Tecnología', 'Moda', 'Hogar', 'Deportes'] },
  { title: 'Ayuda', links: ['Envíos', 'Devoluciones', 'Métodos de pago', 'Preguntas frecuentes'] },
  { title: 'Empresa', links: ['Sobre nosotros', 'Trabaja con nosotros', 'Términos', 'Privacidad'] },
]

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#inicio" className="logo">
            Nova<span>Store</span>
          </a>
          <p>Tu tienda en línea de confianza. Calidad, buen precio y envío rápido.</p>
          <p>hola@novastore.com · +503 2222-0000</p>
        </div>
        {columns.map((column) => (
          <div key={column.title} className="footer__col">
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#inicio">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        © {year} NovaStore. Todos los derechos reservados.
      </div>
    </footer>
  )
}

export default Footer
