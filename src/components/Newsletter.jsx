import { useState } from 'react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className="section">
      <div className="container">
        <div className="newsletter">
          <div>
            <h2>Recibe 10% de descuento</h2>
            <p>Suscríbete y entérate primero de ofertas y lanzamientos.</p>
          </div>
          {subscribed ? (
            <p className="newsletter__success">¡Gracias! Revisa tu correo para tu cupón.</p>
          ) : (
            <form className="newsletter__form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                placeholder="tu@correo.com"
                aria-label="Correo electrónico"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit" className="btn btn--light">
                Suscribirme
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Newsletter
