const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const morgan = require("morgan");

const productRoute = require("./routes/productRoute");
const ProductModel = require("./models/productModel");
dotenv.config({ path: "./config.env" });

//middlewares
const app = express();
app.use(express.json());
app.use(morgan("dev"));

const DB = process.env.DATABASE.replace(
  "<PASSWORD>",
  process.env.DATABASE_PASSWORD
);

app.get("/", (req, res) => {
  res.send("Hello from the Node API");
});

app.use("/api/products", productRoute);

mongoose
  .connect(DB)
  .then(() => {
    console.log("DB Connected");

    app.listen(process.env.PORT, () => {
      console.log("server is running");
    });
  })
  .catch((err) => {
    console.log("Connection Failed");
    console.log(err);
  });
