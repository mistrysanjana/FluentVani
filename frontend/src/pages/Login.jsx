
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff } from 'lucide-react'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function clearLoginForm() {
    setEmail('')
    setPassword('')
    setShowPassword(false)
    setLoading(false)
    setErrorMessage('')

    // Also clear any values restored directly by the browser.
    const emailInput = document.getElementById('email')
    const passwordInput = document.getElementById('password')

    if (emailInput) emailInput.value = ''
    if (passwordInput) passwordInput.value = ''
  }

  useEffect(() => {
    clearLoginForm()

    function handlePageShow() {
      clearLoginForm()
    }

    window.addEventListener('pageshow', handlePageShow)

    return () => {
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')

    if (!email.trim() || !password) {
      setErrorMessage('Please enter your email and password.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({ email, password })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.')
      }
      login(data.user)

      navigate('/dashboard')

    } catch (error) {
      setErrorMessage(
        error.message || 'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="login-brand-spacing">
          <BrandLogo />
        </div>

        
        <h1>Continue your journey</h1>
        <p className="auth-description">
          Sign in to continue
        </p>

        <form onSubmit={handleSubmit} autoComplete="off">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            name="login-email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="off"
            required
          />

          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              name="login-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="auth-options">
            <a href="/forgot-password">Forgot password?</a>
          </div>

          {errorMessage && (
            <p role="alert" style={{ color: '#c0392b' }}>
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <a href="/register">Create account</a>
        </p>
      </section>
    </main>
  )
}

export default Login
