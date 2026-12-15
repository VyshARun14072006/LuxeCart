import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from './ProductCard'

function CategoryPage({ addToCart }) {
  const { category } = useParams()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const decodedCategory = decodeURIComponent(category || '')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'http://localhost:5000/api/products'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        const formattedProducts = data.map((product) => ({
          ...product,
          id: product._id,
        }))

        setProducts(formattedProducts)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categoryProducts = products.filter(
    (product) =>
      product.category?.toLowerCase() ===
      decodedCategory.toLowerCase()
  )

  return (
    <main className="category-page">

      <section className="category-page-hero">
        <Link
          to="/products"
          className="category-back-link"
        >
          ← Back to Collection
        </Link>

        <p className="hero-eyebrow">
          THE LUXECART EDIT
        </p>

        <h1>{decodedCategory}</h1>

        <p>
          Explore our curated selection of
          {` ${decodedCategory.toLowerCase()}`} essentials.
        </p>
      </section>

      <section className="category-products">

        {loading && (
          <div className="products-message">
            <p>Curating your collection...</p>
          </div>
        )}

        {error && (
          <div className="products-message">
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="category-products-header">
              <p>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1
                  ? 'product'
                  : 'products'}
              </p>
            </div>

            {categoryProducts.length > 0 ? (
              <div className="product-grid">
                {categoryProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="products-message">
                <h3>
                  Nothing here yet.
                </h3>

                <p>
                  We're still curating this collection.
                </p>

                <Link
                  to="/products"
                  className="hero-button"
                >
                  View All Products
                </Link>
              </div>
            )}
          </>
        )}

      </section>
    </main>
  )
}

export default CategoryPage
