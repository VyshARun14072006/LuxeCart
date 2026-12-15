import { Link } from 'react-router-dom'

function ProductCard({ product, addToCart }) {
  const imageUrl = product.image?.trim()

  return (
    <article className="product-card">

      <div className="product-image-wrapper">
        <Link
          to={`/products/${product.id}`}
          className="product-image-link"
          aria-label={`View ${product.name}`}
        >
          {imageUrl ? (
            <img
              className="product-image"
              src={imageUrl}
              alt={product.name}
            />
          ) : (
            <div className="product-image-placeholder">
              <span>✦</span>
              <p>{product.name}</p>
            </div>
          )}
        </Link>

        <button
          type="button"
          className="quick-add-button"
          onClick={() => addToCart(product)}
          aria-label={`Add ${product.name} to cart`}
        >
          +
        </button>
      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <Link
          to={`/products/${product.id}`}
          className="product-title-link"
        >
          <h3>{product.name}</h3>
        </Link>

        {product.description && (
          <p className="product-description">
            {product.description}
          </p>
        )}

        <div className="product-bottom">

          <p className="product-price">
            ₹{product.price}
          </p>

          <button
            type="button"
            className="add-cart-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </article>
  )
}

export default ProductCard
