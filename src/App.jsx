import { useCallback, useState } from 'react'
import AuthProvider from './context/AuthProvider'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Benefits from './components/Benefits'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'

function App() {
  const [cart, setCart] = useState([])
  const [authOpen, setAuthOpen] = useState(false)

  const addToCart = (product) => setCart((items) => [...items, product])
  const closeAuth = useCallback(() => setAuthOpen(false), [])

  return (
    <AuthProvider>
      <Navbar cartCount={cart.length} onLoginClick={() => setAuthOpen(true)} />
      <main>
        <Hero />
        <Categories />
        <Products onAddToCart={addToCart} />
        <Benefits />
        <Newsletter />
      </main>
      <Footer />
      {authOpen && <AuthModal onClose={closeAuth} />}
    </AuthProvider>
  )
}

export default App
