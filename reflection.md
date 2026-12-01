# Individual Finals Reflection

### 1. What does Row Level Security do that hiding the key does not?

The publishable key is meant to be accessible from the browser. Row Level Security controls what someone can actually access with that key. In my database, visitors can retrieve products but can't access customer orders simply by just knowing the key.

### 2. Why does my computed field belong in the ViewModel?

My computed field is `stockStatus`. Storing both the quantity and its corresponding status would create two values that need to remain synchronized. For example, a product could have zero stock but still be labeled "available" if its status was not updated. Computing in the ViewModel avoids this inconsistency and keeps the display rule seperate from the database.

### 3. Why does a search with no matches return 200 with an empty array?

Initially, I thought that a search with no results would return an error. However, the 200 status means that Supabase received and processed my request successfully. There just happened to be no products in my database that matched what I searched for. The empty array represents the lack of matching data, not a problem with the request itself.

### 4. Which state was hardest to build, and what did I learn?

The error state needed the most testing because my normal requests were already working. I simulated an offline connection through the Network DevTools and verified that the page remained usable. Restoring the connection and clicking retry taught me that handling an error also involves providing a way to recover from it.

### 5. Where are the three layers in my repository?

- Model: `CatalogModel.js` communicates with Supabase and returns product rows.

- ViewModel: `CatalogViewModel.js` manages state, actions, and stock classification.

- View: `Catalog.js`, `Home.js`, and `Detail.js` display the information provided by the ViewModel.

### 6. What is worse about this build than GC2?

My version combines each clothing size into one stock value, since our GC2 store tracks inventory seperately for each clothing size. A customer could see that a jersey is available without knowing if their preferred size is actually in stock. My implementation is much more simple but less practical/useful.
