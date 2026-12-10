import { products } from '../data'

const formatPrice = (value) =>
  value.toLocaleString('es-SV', { style: 'currency', currency: 'USD' })

function Products({ onAddToCart }) {
  return (
    <section id="productos" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <h2>Productos destacados</h2>
          <p>Los favoritos de nuestros clientes esta semana.</p>
        </div>
        <div className="products">
          {products.map((product) => (
            <article key={product.id} className="product">
              <div className="product__media">
                <img src={product.image} alt={product.name} loading="lazy" />
                {product.oldPrice && <span className="product__tag">Oferta</span>}
              </div>
              <div className="product__body">
                <span className="product__category">{product.category}</span>
                <h3>{product.name}</h3>
                <span className="product__rating">★ {product.rating}</span>
                <div className="product__footer">
                  <div className="product__price">
                    <strong>{formatPrice(product.price)}</strong>
                    {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onAddToCart(product)}
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
