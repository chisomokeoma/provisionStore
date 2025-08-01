var createError = require("http-errors");
var express = require("express");

var app = express();

app.use(express.json());

const products = [];
app.get("/products", (req, res, next) => {
  res.send(products);
});

app.post("/products", (req, res, next) => {
  const id = Math.floor(Math.random() * 1000000);
  const productName = req.body.productName;
  const cost = req.body.cost;
  const stockStatus = req.body.stockStatus;

  const validStatuses = ["in-stock", "low-stock", "out-of-stock"];
  if (!validStatuses.includes(stockStatus)) {
    res.status(400).send("Invalid stock status");
    return;
  }

  products.push({
    id,
    productName,
    cost,
    stockStatus,
    createdAt: new Date(),
  });

  res.status(201).send({ message: "Product added successfully", products });
});

app.get("/products/:id", (req, res, next) => {
  const id = req.params.id;
  let productFound;

  for (let i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      productFound = products[i];
      break;
    }
  }

  if (!productFound) {
    res.status(404).send(`Product with ID ${id} not found`);
    return;
  }

  res.send({
    message: "Product retrieved successfully",
    productFound,
  });
});

app.patch("/products/:id", (req, res, next) => {
  const id = req.params.id;
  const productName = req.body.productName;
  const cost = req.body.cost;
  const createdAt = req.body.createdAt;

  let productFound = false;

  for (let i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      if (productName) products[i].productName = productName;
      if (cost) products[i].cost = cost;
      if (createdAt) products[i].createdAt = new Date(createdAt);
      productFound = true;
      break;
    }
  }

  if (!productFound) {
    res.status(404).send(`Product with ID ${id} is not available`);
    return;
  }

  res.send({
    message: "Product updated successfully",
    products,
  });
});

app.patch("/products/:id/:status", (req, res, next) => {
  const id = req.params.id;
  const newStatus = req.params.status;

  const validStatuses = ["in-stock", "low-stock", "out-of-stock"];
  if (!validStatuses.includes(newStatus)) {
    res.status(400).send("Invalid stock status");
    return;
  }

  let productFound = false;

  for (let i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      products[i].stockStatus = newStatus;
      productFound = true;
      break;
    }
  }

  if (!productFound) {
    res.status(404).send(`Product with ID ${id} is not available`);
    return;
  }

  res.send({
    message: "Product stock status updated successfully",
    products,
  });
});

app.delete("/products/:id", (req, res, next) => {
  const id = req.params.id;
  const updatedProducts = [];
  let deletedProduct;

  for (let i = 0; i < products.length; i++) {
    if (products[i].id != id) {
      updatedProducts.push(products[i]);
    } else {
      deletedProduct = products[i];
    }
  }

  if (!deletedProduct) {
    res.status(404).send(`Product with ID ${id} not found`);
    return;
  }

  products.length = 0;
  products.push(...updatedProducts);

  res.send({ message: "Product deleted successfully", deletedProduct });
});

app.listen(3000, () => {
  console.log("server has started on port 3000");
});

module.exports = app;
