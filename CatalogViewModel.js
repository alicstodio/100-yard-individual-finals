
import {
  getProducts,
  getFeaturedProducts,
  getProductById
} from "./CatalogModel.js";

const { useState, useEffect, useCallback } = React;

// Our one computed field.
export function getStockStatus(stock) {
  if (stock === 0) {
    return "Sold out";
  }

  if (stock <= 3) {
    return "Low stock";
  }

  return "In stock";
}

// Shared hook for the three screens.
function useProductData(loadRows) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      setStatus("loading");
      setError("");
      setProducts([]);

      try {
        const rows = await loadRows();

        if (!active) return;

        const items = rows.map(product => ({
          ...product,
          stockStatus: getStockStatus(product.stock)
        }));

        setProducts(items);

        setStatus(
          items.length === 0 ? "empty" : "ready"
        );

      } catch (err) {
        if (!active) return;

        setError(err.message || "Something went wrong.");
        setStatus("error");
      }
    }

    load();

    return () => {
      active = false;
    };

  }, [loadRows, attempt]);

  function retry() {
    setAttempt(previous => previous + 1);
  }

  return { products, status, error, retry };
}

// List screen ViewModel.
export function useCatalogViewModel(initialQuery = "") {
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);

  const loadRows = useCallback(
    () => getProducts(query),
    [query]
  );

  const data = useProductData(loadRows);

  function search() {
    const nextQuery = searchInput.trim();

    if (nextQuery === query) {
      data.retry();
    } else {
      setQuery(nextQuery);
    }
  }

  function clearSearch() {
    setSearchInput("");

    if (query === "") {
      data.retry();
    } else {
      setQuery("");
    }
  }

  return {
    ...data,
    searchInput,
    setSearchInput,
    query,
    search,
    clearSearch
  };
}

// Home screen ViewModel.
export function useHomeViewModel() {
  const loadRows = useCallback(
    () => getFeaturedProducts(),
    []
  );

  return useProductData(loadRows);
}

// Detail screen ViewModel.
export function useDetailViewModel(id) {
  const loadRows = useCallback(() => {
    if (!/^[1-9]\d*$/.test(String(id))) {
      return Promise.resolve([]);
    }

    return getProductById(id);
  }, [id]);

  return useProductData(loadRows);
}
