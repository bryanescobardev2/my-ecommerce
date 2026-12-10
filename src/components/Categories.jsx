import { categories } from '../data'

function Categories() {
  return (
    <section id="categorias" className="section">
      <div className="container">
        <div className="section__header">
          <h2>Compra por categoría</h2>
          <p>Encuentra rápido lo que buscas.</p>
        </div>
        <div className="categories">
          {categories.map((category) => (
            <a key={category.id} href="#productos" className="category">
              <img src={category.image} alt={category.name} loading="lazy" />
              <div className="category__info">
                <h3>{category.name}</h3>
                <span>{category.items} productos</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
