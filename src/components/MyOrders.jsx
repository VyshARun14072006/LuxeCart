import { useEffect, useState } from 'react'

function MyOrders({ token }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!token) {
          setMessage('Please login to view your orders.')
          setLoading(false)
          return
        }

        const response = await fetch(
          'http://localhost:5000/api/orders',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(
            data.message || 'Failed to fetch orders'
          )
        }

        setOrders(data)
      } catch (error) {
        setMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [token])

  if (!token) {
    return (
      <section>
        <h2>My Orders</h2>
        <p>Please login to view your orders.</p>
      </section>
    )
  }

  if (loading) {
    return (
      <section>
        <h2>My Orders</h2>
        <p>Loading orders...</p>
      </section>
    )
  }

  if (message) {
    return (
      <section>
        <h2>My Orders</h2>
        <p>{message}</p>
      </section>
    )
  }

  return (
    <section>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <article key={order._id}>
            <h3>Order #{order._id}</h3>

            <p>
              Status: <strong>{order.status}</strong>
            </p>

            <p>
              Total: ₹{order.totalAmount}
            </p>

            <h4>Items</h4>

            {order.items.map((item) => (
              <div key={item._id}>
                <p>
                  {item.name} × {item.quantity}
                </p>
                <p>₹{item.price}</p>
              </div>
            ))}

            <h4>Shipping Address</h4>

            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>
              {order.shippingAddress.city} -{' '}
              {order.shippingAddress.postalCode}
            </p>

            <p>
              Ordered:{' '}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </article>
        ))
      )}
    </section>
  )
}

export default MyOrders
