import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      )

      const data = await response.json()

      // Temporary diagnostics
      console.log('LOGIN DATA:', data)
      console.log('TOKEN EXISTS:', !!data.token)

      if (!response.ok) {
        throw new Error(
          data.message || 'Invalid email or password'
        )
      }

      if (!data.token) {
        throw new Error(
          'Login succeeded, but the server did not return a token.'
        )
      }

      // Save authentication token
      localStorage.setItem(
        'token',
        data.token
      )

      // Verify token was actually saved
      const savedToken =
        localStorage.getItem('token')

      console.log(
        'TOKEN SAVED:',
        !!savedToken
      )

      // Save user information
      if (data.user) {
        localStorage.setItem(
          'luxecartUser',
          JSON.stringify(data.user)
        )
      }

      // Go back to homepage
      navigate('/')
    } catch (error) {
      console.error('LOGIN ERROR:', error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">

      <div className="auth-container">

        <p className="hero-eyebrow">
          WELCOME TO LUXECART
        </p>

        <h2>
          Welcome Back
        </h2>

        <p className="auth-subtitle">
          Sign in to continue your luxury
          shopping experience.
        </p>

        <form onSubmit={handleSubmit}>

          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />

          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            required
          />

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Signing in...'
              : 'Sign In'}
          </button>

        </form>

        <p className="auth-footer">
          New to LuxeCart?{' '}
          <span>
            Create an account soon.
          </span>
        </p>

      </div>

    </main>
  )
}

export default Login