import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function ProductDetails({ addToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `http://localhost:5000/api/products/${id}`
        )

        if (!response.ok) {
          throw new Error('Product not found')
        }

        const data = await response.json()

        setProduct({
          ...data,
          id: data._id,
        })
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const increaseQuantity = () => {
    setQuantity((current) => current + 1)
  }

  const decreaseQuantity = () => {
    setQuantity((current) =>
      current > 1 ? current - 1 : 1
    )
  }

  const handleAddToCart = () => {
    if (!product) return

    for (let i = 0; i < quantity; i += 1) {
      addToCart(product)
    }
  }

  if (loading) {
    return (
      <section className="product-details-message">
        <p>Preparing your product...</p>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="product-details-message">
        <h2>Product unavailable</h2>

        <p>
          {error || 'We could not find this product.'}
        </p>

        <button
          type="button"
          onClick={() => navigate('/')}
        >
          Back to Collection
        </button>
      </section>
    )
  }

  const imageUrl = product.image?.trim()

  return (
    <main className="product-details-page">

      <button
        type="button"
        className="product-back-button"
        onClick={() => navigate(-1)}
      >
        ← Back to collection
      </button>

      <div className="product-details">

        <div className="product-details-image">

          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
            />
          ) : (
            <div className="product-details-placeholder">
              <span>✦</span>
              <p>{product.name}</p>
            </div>
          )}

        </div>

        <div className="product-details-content">

          <p className="product-details-category">
            {product.category}
          </p>

          <h1>
            {product.name}
          </h1>

          <p className="product-details-price">
            ₹{product.price}
          </p>

          <div className="product-details-divider" />

          <p className="product-details-description">
            {product.description}
          </p>

          <div className="quantity-selector">

            <span>Quantity</span>

            <div className="quantity-controls">

              <button
                type="button"
                onClick={decreaseQuantity}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

          </div>

          <button
            type="button"
            className="product-details-add"
            onClick={handleAddToCart}
          >
            Add to Bag
          </button>

          <div className="product-details-note">
            <span>✦</span>
            <p>
              Carefully selected by LuxeCart
              for your everyday beauty ritual.
            </p>
          </div>

        </div>

      </div>

    </main>
  )
}

export default ProductDetails
