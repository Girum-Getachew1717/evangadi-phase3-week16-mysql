// Question 1: Connect to the MySQL database and log success or the connection error.

require("dotenv").config();
const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

connection.connect((error) => {
  if (error) {
    console.log("Error connecting to the MySQL database:", error.message);
    return;
  }

  console.log("Connected to the MySQL database");
  connection.end();
});
