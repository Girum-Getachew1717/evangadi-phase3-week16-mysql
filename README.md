# Evangadi Phase 3 Week 16 — MySQL Practice

Practice work for connecting Node.js to MySQL and storing Apple iPhone product data.

## Folders

- `databasePractice` — Question 1 database connection
- `mysql` — Question 1 database connection
- `mysqlPractice` — Questions 1–3: connection, table creation, and the product form

## Setup

1. Create a MySQL database named `myDB`.
2. Copy each `.env.example` file to `.env` and add your MySQL password.
3. Install dependencies in each folder:

```bash
cd databasePractice && npm install
cd ../mysql && npm install
cd ../mysqlPractice && npm install
```

## Run

Question 1:

```bash
cd mysql
npm start
```

Questions 2 and 3:

```bash
cd mysqlPractice
npm start
```

Then open:

- http://localhost:3000 — product form
- http://localhost:3000/install — create the Apple tables
- http://localhost:3000/products — list saved products

The form posts to `/add-product` and inserts `product_name` and `product_url` into the `products` table.
