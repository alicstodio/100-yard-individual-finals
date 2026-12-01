
function Detail({ vm, id }) {
  return (
    <main className="container">

      <a className="back-link" href="?page=list">
        ← Back to Browse
      </a>

      <section aria-live="polite">

        {vm.status === "loading" && (
          <div className="state">
            <h2>Loading product...</h2>
            <p>Retrieving product information.</p>
          </div>
        )}

        {vm.status === "empty" && (
          <div className="state">
            <h2>Product not found</h2>

            <p>
              No product matches ID "{id}".
            </p>

            <a className="button" href="?page=list">
              Browse other products
            </a>
          </div>
        )}

        {vm.status === "error" && (
          <div className="state">
            <h2>Unable to load product</h2>
            <p>{vm.error}</p>

            <button onClick={vm.retry}>
              Retry
            </button>
          </div>
        )}

        {vm.status === "ready" && (
          <article className="detail-card">

  {vm.products[0].image_url && (
    <img
      className="detail-image"
      src={vm.products[0].image_url}
      alt={vm.products[0].name}
    />
  )}

  <p className="eyebrow">
              {vm.products[0].category}
            </p>

            <h1>{vm.products[0].name}</h1>

            <p className="price detail-price">
              ₱{vm.products[0].price.toLocaleString("en-PH")}
            </p>

            <p
              className="stock-status"
              data-status={vm.products[0].stockStatus}
            >
              {vm.products[0].stockStatus}
            </p>

            <dl className="product-specs">

              <dt>Product code</dt>
              <dd>{vm.products[0].sku}</dd>

              <dt>Category</dt>
              <dd>{vm.products[0].category}</dd>

              <dt>Available stock</dt>
              <dd>{vm.products[0].stock} units</dd>

            </dl>

            <a className="button" href="?page=list">
              Continue browsing
            </a>

          </article>
        )}

      </section>

    </main>
  );
}

window.Detail = Detail;
