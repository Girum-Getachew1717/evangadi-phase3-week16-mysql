// Working with databases (MySql) - Practice Exercises
// Question 1: Connect to MySQL with mysql2 and dotenv.
// Question 2: Create the Apple iPhone tables when the app starts and when /install is visited.
// Question 3: Serve index.html and insert form data into the products table.

const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const path = require("path");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

const tableQueries = [
  `CREATE TABLE IF NOT EXISTS products (
      product_id INT AUTO_INCREMENT PRIMARY KEY,
      product_url VARCHAR(255) NOT NULL,
      product_name VARCHAR(255) NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS users (
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      user_name VARCHAR(255) NOT NULL,
      user_password VARCHAR(255) NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS product_descriptions (
      description_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      product_brief_description VARCHAR(255) NOT NULL,
      product_description TEXT,
      product_img VARCHAR(255),
      product_link VARCHAR(255),
      FOREIGN KEY (product_id) REFERENCES products(product_id)
  )`,
  `CREATE TABLE IF NOT EXISTS product_prices (
      price_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      starting_price DECIMAL(10, 2),
      price_range VARCHAR(255),
      FOREIGN KEY (product_id) REFERENCES products(product_id)
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
      order_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT NOT NULL,
      user_id INT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(user_id),
      FOREIGN KEY (product_id) REFERENCES products(product_id)
  )`,
];

function createTables(callback) {
  const runNext = (index) => {
    if (index >= tableQueries.length) {
      callback(null);
      return;
    }

    connection.query(tableQueries[index], (error) => {
      if (error) {
        callback(error);
        return;
      }
      runNext(index + 1);
    });
  };

  runNext(0);
}

connection.connect((error) => {
  if (error) {
    console.log("Error connecting to the MySQL database:", error.message);
    return;
  }

  console.log("Connected to the MySQL database");

  // Question 2, method 1: create the tables as soon as the app runs.
  createTables((tableError) => {
    if (tableError) {
      console.log("Error creating tables on startup:", tableError.message);
      return;
    }
    console.log("Apple iPhone tables are ready");
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Question 2, method 2: create the tables when /install is visited.
app.get("/install", (req, res) => {
  createTables((tableError) => {
    if (tableError) {
      console.log("Error creating tables:", tableError.message);
      res.status(500).send("Could not create the tables");
      return;
    }

    res.send("All tables created successfully");
  });
});

app.get("/products", (req, res) => {
  connection.query(
    "SELECT product_id, product_name, product_url FROM products ORDER BY product_id DESC",
    (error, results) => {
      if (error) {
        console.log("Error reading products:", error.message);
        res.status(500).send("Could not load products");
        return;
      }

      res.json(results);
    }
  );
});

// Question 3: insert the HTML form values into the products table.
app.post("/add-product", (req, res) => {
  const productName = (req.body.product_name || "").trim();
  const productUrl = (req.body.product_url || "").trim();

  if (!productName || !productUrl) {
    res.status(400).send("Product name and product URL are required");
    return;
  }

  connection.query(
    "INSERT INTO products (product_name, product_url) VALUES (?, ?)",
    [productName, productUrl],
    (error, result) => {
      if (error) {
        console.log("Error inserting product:", error.message);
        res.status(500).send("Could not add the product");
        return;
      }

      res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Product added</title>
    <style>
      body { font-family: Arial, Helvetica, sans-serif; background: #f5f5f7; color: #1d1d1f; padding: 40px 16px; }
      main { max-width: 520px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 28px; }
      a { color: #0071e3; }
    </style>
  </head>
  <body>
    <main>
      <h1>Product added successfully</h1>
      <p>New product id: ${result.insertId}</p>
      <p><a href="/">Add another product</a></p>
    </main>
  </body>
</html>`);
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server is running: http://localhost:${PORT}`);
});
