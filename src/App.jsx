import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Benefits from './components/Benefits'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => setCart((items) => [...items, product])

  return (
    <>
      <Navbar cartCount={cart.length} />
      <main>
        <Hero />
        <Categories />
        <Products onAddToCart={addToCart} />
        <Benefits />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
