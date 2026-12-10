import { heroImage } from '../data'

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="pill">Nueva colección 2027</span>
          <h1>
            Todo lo que te gusta, <span className="highlight">en un solo lugar</span>
          </h1>
          <p>
            Descubre productos de tecnología, moda y hogar con los mejores precios,
            envío rápido y devoluciones sin complicaciones.
          </p>
          <div className="hero__cta">
            <a href="#productos" className="btn btn--primary">
              Comprar ahora
            </a>
            <a href="#categorias" className="btn btn--ghost">
              Ver categorías
            </a>
          </div>
          <ul className="hero__stats">
            <li>
              <strong>10k+</strong>
              <span>Clientes felices</span>
            </li>
            <li>
              <strong>800+</strong>
              <span>Productos</span>
            </li>
            <li>
              <strong>4.9★</strong>
              <span>Calificación</span>
            </li>
          </ul>
        </div>
        <div className="hero__media">
          <img src={heroImage} alt="Interior de tienda con ropa y accesorios" />
          <div className="hero__badge">
            <strong>-30%</strong>
            <span>en productos seleccionados</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
