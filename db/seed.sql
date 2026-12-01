
-- 100-Yard Apparel Individual Finals
-- Product names and prices based on the GC2 catalog.
-- Stock is aggregated across sizes.
-- Two inventory quantities are adjusted for state testing.

insert into products (sku, name, category, price, stock)
values
  ('100Y-JER-01', 'Sunday Showdown Home Jersey', 'jerseys', 3200.00, 21),
  ('100Y-JER-02', 'Primetime Away Jersey', 'jerseys', 3300.00, 19),
  ('100Y-JER-03', 'Midnight Alternate Jersey', 'jerseys', 3400.00, 14),
  ('100Y-JER-04', 'Retro Game Day Jersey', 'jerseys', 3100.00, 16),

  ('100Y-HOD-01', 'Endzone Pullover Hoodie', 'hoodies', 2800.00, 16),
  ('100Y-HOD-02', 'Cold Front Fleece Hoodie', 'hoodies', 2950.00, 2),
  ('100Y-HOD-03', 'Sideline Zip Hoodie', 'hoodies', 2650.00, 0),

  ('100Y-TEE-01', 'Tailgate Graphic Tee', 'tees', 1250.00, 28),
  ('100Y-TEE-02', 'Fourth Quarter Tee', 'tees', 1190.00, 15),
  ('100Y-TEE-03', 'Limited Run Championship Tee', 'tees', 1450.00, 27);

-- Product image paths

update products
set image_url = 'img/products/sunday-showdown-home-jersey.webp'
where sku = '100Y-JER-01';

update products
set image_url = 'img/products/primetime-away-jersey.webp'
where sku = '100Y-JER-02';

update products
set image_url = 'img/products/midnight-alternate-jersey.webp'
where sku = '100Y-JER-03';

update products
set image_url = 'img/products/retro-game-day-jersey.webp'
where sku = '100Y-JER-04';

update products
set image_url = 'img/products/endzone-pullover-hoodie.webp'
where sku = '100Y-HOD-01';

update products
set image_url = 'img/products/cold-front-fleece-hoodie.webp'
where sku = '100Y-HOD-02';

update products
set image_url = 'img/products/sideline-zip-hoodie.webp'
where sku = '100Y-HOD-03';

update products
set image_url = 'img/products/tailgate-graphic-tee.webp'
where sku = '100Y-TEE-01';

update products
set image_url = 'img/products/fourth-quarter-tee.webp'
where sku = '100Y-TEE-02';

update products
set image_url = 'img/products/limited-run-championship-tee.webp'
where sku = '100Y-TEE-03';
