# 100-Yard Apparel — Individual Finals

ITMGT 45.03 | Individual Finals
Jose Alejandro Custodio

## About the project

100-Yard Apparel is an online storefront for Filipino NFL fans looking for jerseys, hoodies, and graphic tees at local prices. This project is my individual implementation of our GC2 business using React and Supabase.

Unlike our group project, this version focuses on browsing products from a live database rather than completing the entire purchasing process.

## Features

- Home screen with three featured products

- Searchable product catalog connected to Supabase

- Individual product details retrieved by ID

- Loading, empty, error, and ready states

- Retry functionality for failed requests

- Stock availability badges

- Responsive layout tested at 375px

## How to run

1. Clone or download this repository.

2. Create a free Supabase project.

3. Run `db/schema.sql` in the Supabase SQL Editor, followed by `db/seed.sql`.

4. Copy `config.example.js` into a new file named `config.js`.

5. Replace the placeholders with your Supabase project URL and publishable key.

6. From the project directory, run:

```bash
python3 -m http.server 3000
```

7. Open `http://localhost:3000` in your browser.

Internet is needed to access Supabase and the React CDN. No npm installation or build step is needed.

## Architecture

The project follows the Model-View-ViewModel (MVVM) architecture:

- `CatalogModel.js` handles all requests to Supabase.

- `CatalogViewModel.js` manages screen states, search actions, retry behavior, and the computed stock status.

- `Catalog.js`, `Home.js`, and `Detail.js` render the interface using React.

The stock status is computed in the ViewModel rather than stored in the database.

## Database

| Table | Purpose |
| --- | --- |
| products | Stores ten products, including their prices, stock quantities, and image paths. |
| orders | Holds customer order information for future functionality. |
| order_items | Connects orders to their respective products. |

Row Level Security is enabled on all three tables. Anonymous visitors can read products, while orders and order_items have no anonymous access policies.

## Known limitations

This version does not include cart, checkout, payment, or special-sourcing functionality. Inventory is tracked per product rather than per clothing size, unlike our GC2 implementation.

The product names, prices, and image assets come from our shared business catalog. Two inventory quantities were adjusted to demonstrate low-stock and sold-out states. The application code was developed separately from the group repository.

## Testing

DevTools evidence and the predict-then-run exercise are available in the `docs/` folder. AI assistance is documented in `AIUsage.md`.
