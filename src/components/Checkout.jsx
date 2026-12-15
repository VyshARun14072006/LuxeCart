import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Checkout({ cart, setCart }) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const subtotal = cart.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  )

  const shipping = 0
  const total = subtotal + shipping

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('token')

      console.log(
        'CHECKOUT TOKEN EXISTS:',
        !!token
      )

      if (!token) {
        throw new Error(
          'Authentication token is missing. Please login again.'
        )
      }

      const orderData = {
        items: cart.map((product) => ({
          product: product.id,
          name: product.name,
          price: product.price,
          quantity: product.quantity,
        })),

        totalAmount: total,

        shippingAddress: {
        fullName: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        city: form.city,
        state: form.state,
        postalCode: form.pincode,
},
      }

      console.log(
        'PLACING ORDER:',
        orderData
      )

      const response = await fetch(
        'http://localhost:5000/api/orders',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(orderData),
        }
      )

      const data = await response.json()

      console.log(
        'ORDER RESPONSE:',
        data
      )

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            'Failed to place order'
        )
      }

      // Order successfully created
      setCart([])

      navigate('/orders')
    } catch (error) {
      console.error(
        'CHECKOUT ERROR:',
        error
      )

      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <main className="checkout-page">

        <div className="checkout-empty">

          <p className="hero-eyebrow">
            LUXECART CHECKOUT
          </p>

          <h1>
            Your bag is empty.
          </h1>

          <p>
            Add something beautiful before
            continuing to checkout.
          </p>

          <Link
            to="/products"
            className="hero-button"
          >
            Explore Collection
          </Link>

        </div>

      </main>
    )
  }

  return (
    <main className="checkout-page">

      <div className="checkout-header">

        <p className="hero-eyebrow">
          LUXECART CHECKOUT
        </p>

        <h1>
          Complete Your Order
        </h1>

        <p>
          A little luxury, prepared just for you.
        </p>

      </div>

      <div className="checkout-layout">

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >

          <div className="checkout-block">

            <p className="checkout-step">
              01 — CONTACT
            </p>

            <h2>
              Your details
            </h2>

            <div className="checkout-fields">

              <label>
                Full name

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </label>

              <label>
                Email

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Phone

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="Your phone number"
                />
              </label>

            </div>

          </div>

          <div className="checkout-block">

            <p className="checkout-step">
              02 — DELIVERY
            </p>

            <h2>
              Shipping address
            </h2>

            <div className="checkout-fields">

              <label>
                Address

                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  placeholder="House number, street, area"
                  rows="4"
                />
              </label>

              <div className="checkout-row">

                <label>
                  City

                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  State

                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    required
                  />
                </label>

              </div>

              <label>
                PIN code

                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                  maxLength="6"
                />
              </label>

            </div>

          </div>

          {error && (
            <div className="checkout-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="place-order-button"
            disabled={loading}
          >
            {loading
              ? 'Placing Your Order...'
              : `Place Order • ₹${total.toLocaleString(
                  'en-IN'
                )}`}
          </button>

        </form>

        <aside className="checkout-summary">

          <p className="hero-eyebrow">
            YOUR ORDER
          </p>

          <h2>
            Order Summary
          </h2>

          <div className="checkout-products">

            {cart.map((product) => (
              <div
                className="checkout-product"
                key={product.id}
              >

                <div className="checkout-product-image">

                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                    />
                  ) : (
                    <span>✦</span>
                  )}

                </div>

                <div>

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    Qty: {product.quantity}
                  </p>

                </div>

                <strong>
                  ₹
                  {(
                    product.price *
                    product.quantity
                  ).toLocaleString('en-IN')}
                </strong>

              </div>
            ))}

          </div>

          <div className="summary-divider" />

          <div className="summary-row">
            <span>
              Subtotal
            </span>

            <strong>
              ₹
              {subtotal.toLocaleString(
                'en-IN'
              )}
            </strong>
          </div>

          <div className="summary-row">
            <span>
              Shipping
            </span>

            <strong>
              Complimentary
            </strong>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>
              Total
            </span>

            <strong>
              ₹
              {total.toLocaleString(
                'en-IN'
              )}
            </strong>
          </div>

          <p className="checkout-security">
            Your order is securely processed
            through LuxeCart.
          </p>

        </aside>

      </div>

    </main>
  )
}

export default Checkout
