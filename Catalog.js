
import {
  useCatalogViewModel,
  useHomeViewModel,
  useDetailViewModel
} from "./CatalogViewModel.js";
function ProductCard({ product }) {
  return (
    <article className="product-card">

      {product.image_url && (
        <img
          className="product-image"
          src={product.image_url}
          alt={product.name}
          loading="lazy"
        />
      )}

      <p className="category">
        {product.category}
      </p>

      <h2>{product.name}</h2>

      <p className="price">
        ₱{product.price.toLocaleString("en-PH")}
      </p>

      <p
        className="stock-status"
        data-status={product.stockStatus}
      >
        {product.stockStatus}
      </p>

      <p>{product.stock} units available</p>

      <a
        className="button"
        href={`?page=detail&id=${product.id}`}
      >
        View details
      </a>

    </article>
  );
}

function Catalog({ initialQuery }) {
  const vm = useCatalogViewModel(initialQuery);

  return (
    <main className="container">

      <header className="page-heading">
        <p className="eyebrow">100-YARD APPAREL</p>
        <h1>Find your game-day gear.</h1>
        <p>Browse jerseys, hoodies and tees.</p>
      </header>

      <form
        className="search-form"
        onSubmit={event => {
          event.preventDefault();
          vm.search();
        }}
      >
        <label htmlFor="search">
          Search products
        </label>

        <input
          id="search"
          type="search"
          placeholder="Try hoodie or jersey..."
          value={vm.searchInput}
          onChange={event =>
            vm.setSearchInput(event.target.value)
          }
        />

        <button type="submit">Search</button>

        <button
          type="button"
          onClick={vm.clearSearch}
        >
          Clear
        </button>
      </form>

      <section aria-live="polite">

        {vm.status === "loading" && (
          <div className="state">
            <h2>Loading gear...</h2>
            <p>Retrieving products from our catalog.</p>
          </div>
        )}

        {vm.status === "empty" && (
          <div className="state">
            <h2>No products found</h2>
            <p>
              No products matched "{vm.query}".
              Try another search.
            </p>
            <button onClick={vm.clearSearch}>
              Show all products
            </button>
          </div>
        )}

        {vm.status === "error" && (
          <div className="state">
            <h2>Unable to load products</h2>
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


function Navigation() {
  return (
    <header className="site-header">
      <nav className="navigation">

        <a className="brand" href="?page=home">
          100-YARD APPAREL
        </a>

        <div className="nav-links">
          <a href="?page=home">Home</a>
          <a href="?page=list">Browse</a>
        </div>

      </nav>
    </header>
  );
}

function HomeScreen() {
  const vm = useHomeViewModel();

  return (
    <window.Home
      vm={vm}
      ProductCard={ProductCard}
    />
  );
}

function DetailScreen({ id }) {
  const vm = useDetailViewModel(id);

  return <window.Detail vm={vm} id={id} />;
}

function App() {
  const params = new URLSearchParams(window.location.search);
  const page = params.get("page") || "home";
  const id = params.get("id") || "";
  const query = params.get("q") || "";

  return (
    <>
      <Navigation />

      {page === "home" && <HomeScreen />}

      {page === "list" && (
        <Catalog initialQuery={query} />
      )}

      {page === "detail" && (
        <DetailScreen id={id} />
      )}

      {!["home", "list", "detail"].includes(page) && (
        <main className="container">
          <div className="state">
            <h1>Page not found</h1>
            <a className="button" href="?page=home">
              Return home
            </a>
          </div>
        </main>
      )}

      <footer className="site-footer">
        100-Yard Apparel | Individual Finals
      </footer>
    </>
  );
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(<App />);
