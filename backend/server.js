/** @format */

const express = require("express");

const mysql = require("mysql2");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  password: "8008319427",
  database: "productsData",
  user: "root",
});

db.connect((err) => {
  if (err) {
    console.log("Error occured while connecting server to Database", err);
  }
  console.log("Connected to Database");
});

app.get("/", (req, res) => {
  res.send("Home Data");
});

//create acData Server

app.get("/acData", (req, res) => {
  db.query(`select * from acData;`, (err, acData) => {
    if (err) {
      console.log("Error occured while acData is retrived in server", err);
    }
    console.log("acData is retrived in server", acData);
    res.send(acData);
  });
});

//create bookData Server

app.get("/bookData", (req, res) => {
  db.query(`select * from bookData;`, (err, bookData) => {
    if (err) {
      console.log("Error occured while bookData is retrived in server", err);
    }
    console.log("bookData is retrived in server", bookData);
    res.send(bookData);
  });
});

//create computerData Server

app.get("/computerData", (req, res) => {
  db.query(`select * from computerData;`, (err, computerData) => {
    if (err) {
      console.log("Error occured while bookData is retrived in server", err);
    }
    console.log("bookData is retrived in server", computerData);
    res.send(computerData);
  });
});

//create fridgeData Server

app.get("/fridgeData", (req, res) => {
  db.query(`select * from fridgeData;`, (err, fridgeData) => {
    if (err) {
      console.log("Error occured while bookData is retrived in server", err);
    }
    console.log("bookData is retrived in server", fridgeData);
    res.send(fridgeData);
  });
});

//create furnitureData Server

app.get("/furnitureData", (req, res) => {
  db.query(`select * from furnitureData;`, (err, furnitureData) => {
    if (err) {
      console.log("Error occured while bookData is retrived in server", err);
    }
    console.log("bookData is retrived in server", furnitureData);
    res.send(furnitureData);
  });
});

//create kitchenData Server

app.get("/kitchenData", (req, res) => {
  db.query(`select * from kitchenData;`, (err, kitchenData) => {
    if (err) {
      console.log("Error occured while kitchenData is retrived in server", err);
    }
    console.log("bookData is retrived in server", kitchenData);
    res.send(kitchenData);
  });
});

app.get("/menData", (req, res) => {
  db.query(`select * from menData;`, (err, menData) => {
    if (err) {
      console.log("Error Occured while menData is retrived in server");
    }
    console.log("menData is retrieve Data in server", menData);
    res.send(menData);
  });
});

app.get("/mobileData", (req, res) => {
  db.query(`select * from mobileData;`, (err, mobileData) => {
    if (err) {
      console.log("Error Occured while mobileData is retrived in server");
    }
    console.log("menData is retrieve Data in server", mobileData);
    res.send(mobileData);
  });
});

app.get("/speakerData", (req, res) => {
  db.query(`select * from speakerData;`, (err, speakerData) => {
    if (err) {
      console.log("Error Occured while speakerData is retrived in server");
    }
    console.log("speakerData is retrieve Data in server", speakerData);
    res.send(speakerData);
  });
});

app.get("/tvData", (req, res) => {
  db.query(`select * from tvData;`, (err, tvData) => {
    if (err) {
      console.log("Error Occured while tvData is retrived in server");
    }
    console.log("tvData is retrieve Data in server", tvData);
    res.send(tvData);
  });
});

app.get("/watchData", (req, res) => {
  db.query(`select * from watches;`, (err, watchData) => {
    if (err) {
      console.log("Error Occured while watchData is retrived in server");
    }
    console.log("watchData is retrieve Data in server", watchData);
    res.send(watchData);
  });
});

app.get("/womenData", (req, res) => {
  db.query(`select * from woman_wear;`, (err, womenData) => {
    if (err) {
      console.log(
        "Error Occured while womenData is retrived data in server",
        err,
      );
    }
    console.log("womenData is retrieved in server");
    res.send(womenData);
  });
});

let PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server Creating");
});
