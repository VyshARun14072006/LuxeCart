import { Link } from 'react-router-dom'

function Cart({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}) {
  const subtotal = cart.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  )

  const shipping = subtotal > 0 ? 0 : 0
  const total = subtotal + shipping

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <section className="empty-cart">
          <p className="hero-eyebrow">
            YOUR LUXECART BAG
          </p>

          <h1>
            Your bag is
            <br />
            beautifully empty.
          </h1>

          <p>
            Discover something special and make it yours.
          </p>

          <Link
            to="/products"
            className="hero-button"
          >
            Explore Collection
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="cart-page">

      <section className="cart-header">
        <p className="hero-eyebrow">
          YOUR LUXECART BAG
        </p>

        <h1>
          Your Selection
        </h1>

        <p>
          {cart.length}{' '}
          {cart.length === 1
            ? 'item'
            : 'items'}{' '}
          curated for you.
        </p>
      </section>

      <section className="cart-content">

        <div className="cart-items">

          {cart.map((product) => (
            <article
              className="luxury-cart-item"
              key={product.id}
            >

              <div className="cart-product-image">

                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                ) : (
                  <span>✦</span>
                )}

              </div>

              <div className="cart-product-details">

                <p className="product-category">
                  {product.category}
                </p>

                <h2>
                  {product.name}
                </h2>

                <p className="cart-product-price">
                  ₹{product.price}
                </p>

                <div className="cart-actions">

                  <div className="quantity-control">

                    <button
                      type="button"
                      onClick={() =>
                        decreaseQuantity(product.id)
                      }
                    >
                      −
                    </button>

                    <span>
                      {product.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        increaseQuantity(product.id)
                      }
                    >
                      +
                    </button>

                  </div>

                  <button
                    type="button"
                    className="remove-item"
                    onClick={() =>
                      removeFromCart(product.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

              <div className="cart-line-total">
                ₹
                {(
                  product.price *
                  product.quantity
                ).toLocaleString('en-IN')}
              </div>

            </article>
          ))}

        </div>

        <aside className="cart-summary">

          <p className="hero-eyebrow">
            ORDER SUMMARY
          </p>

          <h2>
            Your total
          </h2>

          <div className="summary-row">
            <span>Subtotal</span>

            <strong>
              ₹{subtotal.toLocaleString('en-IN')}
            </strong>
          </div>

          <div className="summary-row">
            <span>Shipping</span>

            <strong>
              Complimentary
            </strong>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Total</span>

            <strong>
              ₹{total.toLocaleString('en-IN')}
            </strong>
          </div>

          <Link
            to="/checkout"
            className="checkout-button"
          >
            Continue to Checkout
          </Link>

          <Link
            to="/products"
            className="continue-shopping"
          >
            ← Continue Shopping
          </Link>

        </aside>

      </section>

    </main>
  )
}

export default Cart