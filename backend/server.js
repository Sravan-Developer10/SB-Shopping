/** @format */

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = require("./db");

app.get("/", (req, res) => {
  res.send("Home Data");
});

// Test Database Connection
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SHOW TABLES");
    res.send(rows);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
});

// Common function to retrieve table data
const getTableData = (tableName) => {
  return async (req, res) => {
    try {
      const [rows] = await db.query(`SELECT * FROM ${tableName};`);
      console.log(`${tableName} retrieved successfully`);
      res.json(rows);
    } catch (error) {
      console.log(`Error retrieving ${tableName}:`, error.message);
      res.status(500).json({ error: error.message });
    }
  };
};

// Product API Routes

app.get("/acData", getTableData("acData"));

app.get("/bookData", getTableData("bookData"));

app.get("/computerData", getTableData("computerData"));

app.get("/fridgeData", getTableData("fridgeData"));

app.get("/furnitureData", getTableData("furnitureData"));

app.get("/kitchenData", getTableData("kitchenData"));

app.get("/menData", getTableData("menData"));

app.get("/mobileData", getTableData("mobileData"));

app.get("/speakerData", getTableData("speakerData"));

app.get("/tvData", getTableData("tvData"));

app.get("/watchData", getTableData("watches"));

app.get("/womenData", getTableData("Woman_Wear"));

// Start Server

const tables = [
  "Woman_Wear",
  "acData",
  "bookData",
  "computerData",
  "fridgeData",
  "furnitureData",
  "kitchenData",
  "menData",
  "mobileData",
  "speakerData",
  "tvData",
  "watches",
];

app.get("/wholeproductsData", async (req, res) => {
  try {
    const results = await Promise.all(
      tables.map((table) => db.query(`SELECT * FROM \`${table}\``)),
    );
    const allProducts = results.flatMap(([rows]) => rows);
    res.json(allProducts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
