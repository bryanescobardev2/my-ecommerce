import { useEffect, useState } from 'react'
import { useAuth } from '../context/authContext'

const errorMessages = {
  'Invalid login credentials': 'Correo o contraseña incorrectos.',
  'Email not confirmed': 'Confirma tu correo antes de iniciar sesión.',
  'User already registered': 'Ya existe una cuenta con este correo.',
}

const translateError = (message) => errorMessages[message] ?? message

function AuthModal({ onClose }) {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  const isLogin = mode === 'login'

  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const switchMode = (newMode) => {
    setMode(newMode)
    setError('')
    setInfo('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setInfo('')

    const { data, error: authError } = isLogin
      ? await signIn(email, password)
      : await signUp(email, password)

    setLoading(false)

    if (authError) {
      setError(translateError(authError.message))
      return
    }

    if (data?.session) {
      onClose()
    } else {
      setInfo('Cuenta creada. Revisa tu correo para confirmarla y luego inicia sesión.')
      setMode('login')
    }
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title" onClick={onClose}>
      <div className="modal__card" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal__close" aria-label="Cerrar" onClick={onClose}>
          ×
        </button>

        <h2 id="auth-title">{isLogin ? 'Bienvenido de vuelta' : 'Crea tu cuenta'}</h2>
        <p className="modal__subtitle">
          {isLogin ? 'Inicia sesión para continuar con tu compra.' : 'Regístrate y recibe ofertas exclusivas.'}
        </p>

        <div className="tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={isLogin}
            className={isLogin ? 'is-active' : ''}
            onClick={() => switchMode('login')}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isLogin}
            className={!isLogin ? 'is-active' : ''}
            onClick={() => switchMode('register')}
          >
            Registrarse
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Correo electrónico
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label>
            Contraseña
            <input
              type="password"
              required
              minLength={6}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error && <p className="auth-form__error">{error}</p>}
          {info && <p className="auth-form__info">{info}</p>}

          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? 'Procesando...' : isLogin ? 'Iniciar sesión' : 'Crear cuenta'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AuthModal
