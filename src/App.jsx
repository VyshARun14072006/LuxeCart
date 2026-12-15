import { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryShowcase from './components/CategoryShowcase'
import FeaturedProducts from './components/FeaturedProducts'
import CategoryPage from './components/CategoryPage'
import Cart from './components/Cart'
import ProductDetails from './components/ProductDetails'
import Checkout from './components/Checkout'
import Login from './pages/Login'
import Orders from './pages/Orders'
import AdminDashboard from './pages/admin/AdminDashboard'
import ProtectedAdminRoute from './components/ProtectedAdminRoute'

import './App.css'

function Home({ addToCart }) {
  return (
    <>
      <Hero />

      <CategoryShowcase />

      <FeaturedProducts
        addToCart={addToCart}
      />

      <section className="brand-story">
        <div className="brand-story-content">
          <p className="hero-eyebrow">
            THE LUXECART PHILOSOPHY
          </p>

          <h2>
            Beauty should feel
            <br />
            beautifully personal.
          </h2>

          <p>
            LuxeCart brings together thoughtfully selected
            beauty essentials for people who believe everyday
            rituals deserve a little more luxury.
          </p>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-content">
          <p className="hero-eyebrow">
            THE DAILY RITUAL
          </p>

          <h2>
            Your routine.
            <br />
            Elevated.
          </h2>

          <p>
            From your first skincare ritual to the final touch
            of fragrance, discover products made for moments
            that belong entirely to you.
          </p>
        </div>
      </section>
    </>
  )
}

function Products({ addToCart }) {
  return (
    <FeaturedProducts
      addToCart={addToCart}
    />
  )
}

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      )
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ])
    }
  }

  const removeFromCart = (productId) => {
    setCart(
      cart.filter(
        (product) => product.id !== productId
      )
    )
  }

  const increaseQuantity = (productId) => {
    setCart(
      cart.map((product) =>
        product.id === productId
          ? {
              ...product,
              quantity: product.quantity + 1,
            }
          : product
      )
    )
  }

  const decreaseQuantity = (productId) => {
    setCart(
      cart.map((product) =>
        product.id === productId &&
        product.quantity > 1
          ? {
              ...product,
              quantity: product.quantity - 1,
            }
          : product
      )
    )
  }

  const cartCount = cart.reduce(
    (total, product) =>
      total + product.quantity,
    0
  )

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={
            <Home addToCart={addToCart} />
          }
        />

        {/* PRODUCTS */}

        <Route
          path="/products"
          element={
            <Products
              addToCart={addToCart}
            />
          }
        />

        {/* PRODUCT DETAILS */}

        <Route
          path="/products/:id"
          element={
            <ProductDetails
              addToCart={addToCart}
            />
          }
        />

        {/* CATEGORY */}

        <Route
          path="/category/:category"
          element={
            <CategoryPage
              addToCart={addToCart}
            />
          }
        />

        {/* CART */}

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              increaseQuantity={
                increaseQuantity
              }
              decreaseQuantity={
                decreaseQuantity
              }
            />
          }
        />

        {/* CHECKOUT */}

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              setCart={setCart}
            />
          }
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* ORDERS */}

        <Route
          path="/orders"
          element={<Orders />}
        />


        {/* ADMIN DASHBOARD */}

        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
