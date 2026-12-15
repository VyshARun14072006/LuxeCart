import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

function FeaturedProducts({
  addToCart,
  selectedCategory,
}) {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(
    selectedCategory || 'All'
  )
  const [sort, setSort] = useState('featured')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // =========================
  // FETCH PRODUCTS
  // =========================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'http://localhost:5000/api/products'
        )

        if (!response.ok) {
          throw new Error(
            'Failed to fetch products'
          )
        }

        const data = await response.json()

        const formattedProducts = data.map(
          (product) => ({
            ...product,
            id: product._id,
          })
        )

        setProducts(formattedProducts)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // =========================
  // CATEGORY FROM SHOWCASE
  // =========================

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory)
    }
  }, [selectedCategory])

  // =========================
  // FILTER + SORT
  // =========================

  const filteredProducts = [...products]
    .filter((product) => {
      const productName =
        product.name?.toLowerCase() || ''

      const productCategory =
        product.category || ''

      const searchTerm =
        search.toLowerCase().trim()

      const matchesSearch =
        productName.includes(searchTerm)

      const matchesCategory =
        category === 'All' ||
        productCategory === category

      return (
        matchesSearch &&
        matchesCategory
      )
    })
    .sort((a, b) => {
      if (sort === 'lowToHigh') {
        return a.price - b.price
      }

      if (sort === 'highToLow') {
        return b.price - a.price
      }

      return 0
    })

  // =========================
  // CATEGORIES
  // =========================

  const categories = [
    'All',
    'Makeup',
    'Skincare',
    'Fragrance',
    'Haircare',
    'Body Care',
  ]

  // =========================
  // CLEAR FILTERS
  // =========================

  const clearFilters = () => {
    setSearch('')
    setCategory('All')
    setSort('featured')
  }

  return (
    <section
      className="products-section"
      id="products"
    >

      {/* =========================
          SECTION INTRO
      ========================= */}

      <div className="products-header">

        <p className="hero-eyebrow">
          THE LUXECART COLLECTION
        </p>

        <h2>
          Curated Beauty
        </h2>

        <p className="products-intro">
          Discover elevated essentials across
          makeup, skincare, fragrance, hair
          and body.
        </p>

      </div>

      {/* =========================
          CATEGORY NAVIGATION
      ========================= */}

      <div className="category-navigation">

        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={
              category === item
                ? 'category-button active'
                : 'category-button'
            }
            onClick={() =>
              setCategory(item)
            }
          >
            {item}
          </button>
        ))}

      </div>

      {/* =========================
          SEARCH + SORT
      ========================= */}

      <div className="product-toolbar">

        <div className="product-search">

          <span className="search-icon">
            ⌕
          </span>

          <input
            type="text"
            placeholder="Search the collection"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            aria-label="Search products"
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() =>
                setSearch('')
              }
              aria-label="Clear search"
            >
              ×
            </button>
          )}

        </div>

        <select
          className="product-sort"
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
          aria-label="Sort products"
        >
          <option value="featured">
            Featured
          </option>

          <option value="lowToHigh">
            Price: Low to High
          </option>

          <option value="highToLow">
            Price: High to Low
          </option>
        </select>

      </div>

      {/* =========================
          PRODUCT META
      ========================= */}

      {!loading && !error && (
        <div className="products-meta">

          <span>
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1
              ? 'piece'
              : 'pieces'}
          </span>

          <span>
            {category === 'All'
              ? 'All Collection'
              : category}
          </span>

        </div>
      )}

      {/* =========================
          LOADING
      ========================= */}

      {loading && (
        <div className="products-message">
          <p>
            Curating your collection...
          </p>
        </div>
      )}

      {/* =========================
          ERROR
      ========================= */}

      {error && (
        <div className="products-message">

          <h3>
            Something went wrong
          </h3>

          <p>
            {error}
          </p>

        </div>
      )}

      {/* =========================
          PRODUCTS
      ========================= */}

      {!loading && !error && (
        <>
          {filteredProducts.length > 0 ? (

            <div className="product-grid">

              {filteredProducts.map(
                (product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                  />
                )
              )}

            </div>

          ) : (

            <div className="products-message">

              <h3>
                Nothing found
              </h3>

              <p>
                Try another search or
                explore a different category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                View All Products
              </button>

            </div>

          )}
        </>
      )}

    </section>
  )
}

export default FeaturedProducts
