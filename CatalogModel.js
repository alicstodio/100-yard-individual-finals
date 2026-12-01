
import {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
} from "./config.js";

// Send a request to the Supabase REST API.
async function fetchRows(url) {
  const response = await fetch(url, {
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY
    }
  });

  if (!response.ok) {
    throw new Error(
      `Could not load products (${response.status})`
    );
  }

  return await response.json();
}

// Retrieve products, optionally filtered by name.
export async function getProducts(query = "") {
  let url =
    `${SUPABASE_URL}/rest/v1/products` +
    "?select=id,sku,name,category,price,stock,image_url" +
    "&order=name";

  if (query.trim()) {
    url += `&name=ilike.*${encodeURIComponent(query.trim())}*`;
  }

  return fetchRows(url);
}

// Retrieve up to three products for the Home screen.
export async function getFeaturedProducts() {
  const url =
    `${SUPABASE_URL}/rest/v1/products` +
    "?select=id,sku,name,category,price,stock,image_url" +
    "&sku=in.(100Y-JER-01,100Y-HOD-01,100Y-TEE-01)" +
    "&order=name&limit=3";

  return fetchRows(url);
}

// Retrieve a single product using its database ID.
export async function getProductById(id) {
  const url =
    `${SUPABASE_URL}/rest/v1/products` +
    `?select=*&id=eq.${encodeURIComponent(id)}`;

  return fetchRows(url);
}
