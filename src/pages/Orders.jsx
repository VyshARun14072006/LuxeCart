import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        setError('')

        const token = localStorage.getItem('token')

        if (!token) {
          setError('Please login to view your orders.')
          return
        }

        const response = await fetch(
          'http://localhost:5000/api/orders',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(
            data.message || 'Failed to load orders'
          )
        }

        setOrders(
          Array.isArray(data)
            ? data
            : data.orders || []
        )
      } catch (error) {
        console.error('ORDERS ERROR:', error)
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  if (loading) {
    return (
      <main className="orders-page">
        <div className="orders-container">
          <p className="hero-eyebrow">
            LUXECART
          </p>

          <h1>
            Your Orders
          </h1>

          <p>
            Loading your orders...
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="orders-page">

      <div className="orders-container">

        <div className="orders-header">
          <p className="hero-eyebrow">
            LUXECART ACCOUNT
          </p>

          <h1>
            Your Orders
          </h1>

          <p>
            A record of your LuxeCart purchases.
          </p>
        </div>

        {error && (
          <div className="orders-message">
            <p>{error}</p>
          </div>
        )}

        {!error && orders.length === 0 && (
          <div className="orders-empty">

            <p className="hero-eyebrow">
              YOUR COLLECTION
            </p>

            <h2>
              No orders yet.
            </h2>

            <p>
              Your next LuxeCart purchase will appear here.
            </p>

            <Link
              to="/products"
              className="hero-button"
            >
              Explore Collection
            </Link>

          </div>
        )}

        {!error && orders.length > 0 && (
          <div className="orders-list">

            {orders.map((order) => (
              <article
                className="order-card"
                key={order._id || order.id}
              >

                <div className="order-card-header">

                  <div>
                    <p className="order-label">
                      ORDER
                    </p>

                    <h2>
                      #{String(
                        order._id || order.id
                      ).slice(-8).toUpperCase()}
                    </h2>
                  </div>

                  <div className="order-status">
                    {order.status || 'Processing'}
                  </div>

                </div>

                <div className="order-items">

                  {(order.items || []).map(
                    (item, index) => (
                      <div
                        className="order-item"
                        key={
                          item._id ||
                          item.product ||
                          index
                        }
                      >

                        <div className="order-item-info">

                          <h3>
                            {item.name ||
                              'LuxeCart Product'}
                          </h3>

                          <p>
                            Quantity: {item.quantity}
                          </p>

                        </div>

                        <strong>
                          ₹
                          {(
                            Number(item.price || 0) *
                            Number(item.quantity || 1)
                          ).toLocaleString('en-IN')}
                        </strong>

                      </div>
                    )
                  )}

                </div>

                <div className="order-card-footer">

                  <span>
                    Total
                  </span>

                  <strong>
                    ₹
                    {Number(
                      order.totalAmount || 0
                    ).toLocaleString('en-IN')}
                  </strong>

                </div>

              </article>
            ))}

          </div>
        )}

      </div>

    </main>
  )
}

export default Orders
