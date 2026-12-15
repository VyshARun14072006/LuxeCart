import { Link, useNavigate } from 'react-router-dom'

function Navbar({ cartCount }) {
  const navigate = useNavigate()

  const token = localStorage.getItem('token')

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
    window.location.reload()
  }

  return (
    <nav className="navbar">

      <div className="navbar-brand">
        <Link
          to="/"
          className="brand-name"
        >
          LuxeCart
        </Link>

        <span className="brand-tagline">
          BEAUTY • CURATED
        </span>
      </div>

      <div className="navbar-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/products">
          Collection
        </Link>

        <Link to="/cart">
          Bag ({cartCount})
        </Link>

        {token ? (
          <>
            <Link to="/orders">
              Orders
            </Link>

            <button
              type="button"
              className="nav-button logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            type="button"
            className="nav-button login-button"
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        )}

      </div>

    </nav>
  )
}

export default Navbar
