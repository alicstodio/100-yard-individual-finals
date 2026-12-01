# Predict, Then Run

## Function selected

`getStockStatus(stock)` in `CatalogViewModel.js`

This function determines the stock status displayed on the storefront based on the available quantity of a product.

## Predictions before running

| Input | Predicted output | Reason |
| --- | --- | --- |
| 0 | Sold out | No units are available. |
| 3 | Low stock | Three units is the upper boundary for low stock. |
| 4 | In stock | Four units is above the low-stock threshold. |

## Actual results

I imported `CatalogViewModel.js` through the Chrome DevTools Console and ran the following commands:

```
vm.getStockStatus(0)
'Sold out'

vm.getStockStatus(3)
'Low stock'

vm.getStockStatus(4)
'In stock'
```

All three actual outputs matched my predictions.

## Explanation of mismatches

There were no mismatches. I specifically chose 3 and 4 because they are on opposite sides of the low-stock threshold. I also tested 0 to check whether the function distinguishes a completely sold-out product from one with limited stock.

This confirmed that the order of the conditions matters. If the low-stock condition were checked before the sold-out condition, a product with zero stock would incorrectly be labeled as low stock.