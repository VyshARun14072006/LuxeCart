import { Link } from 'react-router-dom'

const categories = [
  {
    name: 'Makeup',
    subtitle: 'Complexion • Color • Glow',
    description:
      'Refined essentials for effortless everyday looks.',
  },
  {
    name: 'Skincare',
    subtitle: 'Cleanse • Hydrate • Renew',
    description:
      'Thoughtfully selected rituals for luminous skin.',
  },
  {
    name: 'Fragrance',
    subtitle: 'Eau de Parfum • Signature Scents',
    description:
      'Discover scents designed to become unforgettable.',
  },
  {
    name: 'Haircare',
    subtitle: 'Repair • Nourish • Shine',
    description:
      'Elevated care for beautifully healthy hair.',
  },
  {
    name: 'Body Care',
    subtitle: 'Polish • Soften • Indulge',
    description:
      'Turn everyday body care into a ritual.',
  },
]

function CategoryShowcase() {
  return (
    <section className="category-showcase">
      <div className="category-header">
        <p className="hero-eyebrow">
          SHOP BY CATEGORY
        </p>

        <h2>
          Find your ritual.
        </h2>

        <p>
          Explore our curated edit of beauty,
          care and fragrance.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/category/${encodeURIComponent(
              category.name
            )}`}
            className="category-card"
          >
            <div className="category-card-inner">
              <span className="category-number">
                {String(
                  categories.indexOf(category) + 1
                ).padStart(2, '0')}
              </span>

              <div className="category-content">
                <p className="category-subtitle">
                  {category.subtitle}
                </p>

                <h3>{category.name}</h3>

                <p className="category-description">
                  {category.description}
                </p>

                <span className="category-link">
                  Explore
                  <span>→</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CategoryShowcase
