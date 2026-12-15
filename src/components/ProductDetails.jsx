import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function ProductDetails({ addToCart }) {
  const { id } = useParams()

  const [product, setProduct] = useState(null)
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

  if (loading) {
    return (
      <main className="product-details-page">
        <div className="product-details-message">
          <p>Preparing your product...</p>
        </div>
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="product-details-page">
        <div className="product-details-message">
          <h2>Product unavailable</h2>

          <p>
            We couldn't find the product you're looking for.
          </p>

          <Link
            to="/products"
            className="hero-button"
          >
            Return to Collection
          </Link>
        </div>
      </main>
    )
  }

  const imageUrl = product.image?.trim()

  return (
    <main className="product-details-page">

      <div className="product-details-container">

        <Link
          to="/products"
          className="product-details-back"
        >
          ← Back to Collection
        </Link>

        <div className="product-details-grid">

          <div className="product-details-image">

            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
              />
            ) : (
              <div className="product-details-placeholder">
                <span>✦</span>
              </div>
            )}

          </div>

          <div className="product-details-info">

            <p className="hero-eyebrow">
              {product.category}
            </p>

            <h1>{product.name}</h1>

            <p className="product-details-price">
              ₹{product.price}
            </p>

            <div className="product-details-divider" />

            <p className="product-details-description">
              {product.description}
            </p>

            <div className="product-details-meta">
              <div>
                <span>Collection</span>
                <strong>
                  LuxeCart
                </strong>
              </div>

              <div>
                <span>Category</span>
                <strong>
                  {product.category}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="product-details-add"
              onClick={() => addToCart(product)}
            >
              Add to Bag
            </button>

            <p className="product-details-note">
              Complimentary luxury packaging on
              every LuxeCart order.
            </p>

          </div>

        </div>

      </div>

    </main>
  )
}

export default ProductDetails
