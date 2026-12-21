# Set C – Product Inventory Management API

FSD Workshop-1 | Mid-Term Practical Assessment (MT-2)

A REST API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** to perform CRUD operations on a product inventory collection.

## Database & Model Details

| Item | Value |
| --- | --- |
| Database name | `inventoryDB` |
| Mongoose model | `Product` |
| Collection | `products` |
| MongoDB connection | `mongodb://127.0.0.1:27017/inventoryDB` |
| Server port | `3000` |

## Record Structure

| Field | Data Type | Description |
| --- | --- | --- |
| `name` | String | Product name (required) |
| `category` | String | Product category (required) |
| `price` | Number | Price of one unit (required, numeric, >= 0) |
| `quantity` | Number | Available quantity (required, numeric, >= 0) |

## Setup & Run

1. Rename the project folder to `FSD_MT2_<your_name>_<your_rollno>`.
2. Make sure MongoDB is running locally on `127.0.0.1:27017`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
   (or `node server.js`)

## API Endpoints

### 1. CREATE – Add a New Product
- **Method:** `POST`
- **URL:** `http://localhost:3000/products`
- **Sample Body:**
  ```json
  {
    "name": "Wireless Mouse",
    "category": "Electronics",
    "price": 799,
    "quantity": 25
  }
  ```
- **Responses:** `201 Created` with saved product, `400 Bad Request` on invalid input.

### 2. READ – Retrieve All Products
- **Method:** `GET`
- **URL:** `http://localhost:3000/products`
- **Response:** `200 OK` with JSON array of all products.

### 3. UPDATE – Update a Product by ID
- **Method:** `PUT`
- **URL:** `http://localhost:3000/products/:id`
- **Sample Body:**
  ```json
  {
    "price": 749,
    "quantity": 20
  }
  ```
- **Responses:** `200 OK` with updated product, `404 Not Found` if ID does not exist, `400 Bad Request` on invalid ID or input.

### 4. DELETE – Delete a Product by ID
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/products/:id`
- **Responses:** `200 OK` with success message, `404 Not Found` if ID does not exist, `400 Bad Request` on invalid ID format.

## Testing Checklist (Postman / Thunder Client)

- [ ] Test `POST /products` by adding at least 3 product records.
- [ ] Test `GET /products` and verify all inserted records are returned.
- [ ] Test `PUT /products/:id` by updating one existing record using its MongoDB `_id`.
- [ ] Test `DELETE /products/:id` by deleting one existing record using its MongoDB `_id`.
- [ ] Test `PUT` and `DELETE` with a non-existing valid ObjectId (returns `404`) and an invalid ID string (returns `400`).
- [ ] Verify the `inventoryDB` database and `products` collection contain the expected documents.

## Submission Files

Ensure the following files are pushed to GitHub (do **not** upload `node_modules`):
- `server.js`
- `package.json`
- `package-lock.json`
- `README.md`
- `.gitignore`
