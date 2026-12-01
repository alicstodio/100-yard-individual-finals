
function Home({ vm, ProductCard }) {
  return (
    <main className="container">

      <section className="hero">
        <p className="eyebrow">
          BUILT FOR GAME DAY
        </p>

        <h1>Rep your team. Right here in the Philippines.</h1>

        <p>
          NFL jerseys, hoodies and tees at local
          peso prices.
        </p>

        <a className="button" href="?page=list">
          Browse gear
        </a>
      </section>

      <section aria-live="polite">
        <h2>Featured gear</h2>

        {vm.status === "loading" && (
          <div className="state">
            <h3>Loading featured gear...</h3>
            <p>Retrieving our featured products.</p>
          </div>
        )}

        {vm.status === "empty" && (
          <div className="state">
            <h3>No featured products available</h3>
            <p>Browse the rest of our catalog.</p>
            <a className="button" href="?page=list">
              Browse all gear
            </a>
          </div>
        )}

        {vm.status === "error" && (
          <div className="state">
            <h3>Unable to load featured products</h3>
            <p>{vm.error}</p>

            <button onClick={vm.retry}>
              Retry
            </button>
          </div>
        )}

        {vm.status === "ready" && (
          <div className="product-grid">
            {vm.products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

    </main>
  );
}

window.Home = Home;
