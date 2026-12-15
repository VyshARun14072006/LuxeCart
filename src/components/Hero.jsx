function Hero() {
  const handleShopNow = () => {
    document
      .getElementById('products')
      ?.scrollIntoView({
        behavior: 'smooth',
      })
  }

  return (
    <main className="hero">
      <div className="hero-content">

        <p className="hero-eyebrow">
          THE LUXECART EDIT
        </p>

        <h1>
          Beauty,
          <br />
          <em>Curated.</em>
        </h1>

        <p className="hero-description">
          Discover elevated beauty essentials,
          thoughtfully selected for a more beautiful
          everyday ritual.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="hero-button"
            onClick={handleShopNow}
          >
            Explore Collection
          </button>

          <button
            type="button"
            className="hero-secondary-button"
            onClick={handleShopNow}
          >
            Shop Bestsellers
          </button>
        </div>

        <div className="hero-signature">
          <span>MAKEUP</span>
          <span>SKINCARE</span>
          <span>FRAGRANCE</span>
          <span>BODY</span>
        </div>

      </div>
    </main>
  )
}

export default Hero
