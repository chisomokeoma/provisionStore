const express = require("express");
const app = express();

app.use(express.json());

let products = [];

function generateProductId() {
  return Math.floor(Math.random() * 1000000);
}

function isValidStockStatus(status) {
  const validStatuses = ["in-stock", "low-stock", "out-of-stock"];
  return validStatuses.includes(status);
}

function findProductById(id) {
  return products.find((product) => product.id == id);
}

app.get("/products", (req, res) => {
  res.json({
    success: true,
    data: products,
    message: "Products added successfully",
  });
});

app.get("/products/:id", (req, res) => {
  const { id } = req.params;
  const product = findProductById(id);

  if (!product) {
    return res.status(404).send({
      success: false,
      message: `Product with ID ${id} not found`,
    });
  }

  res.json({
    success: true,
    data: product,
    message: "Product retrieved successfully",
  });
});

app.post("/products", (req, res) => {
  const { productName, cost, stockStatus } = req.body;

  if (!productName || !cost || !stockStatus) {
    return res.status(400).send({
      message:
        "Missing required fields: productName, cost, and stockStatus are required",
    });
  }

  if (!isValidStockStatus(stockStatus)) {
    return res.status(400).send({
      message:
        "Invalid stock status. Must be 'in-stock', 'low-stock', or 'out-of-stock'",
    });
  }

  const newProduct = {
    id: generateProductId(),
    productName,
    cost: parseFloat(cost),
    stockStatus,
    createdAt: new Date(),
  };

  products.push(newProduct);

  res.status(201).send({
    message: "Product added successfully",
    newProduct,
  });
});

app.patch("/products/:id", (req, res) => {
  const { id } = req.params;
  const { productName, cost, createdAt } = req.body;

  const product = findProductById(id);

  if (!product) {
    return res.status(404).send({
      success: false,
      message: `Product with ID ${id} is not available`,
    });
  }

  if (productName !== undefined) {
    product.productName = productName;
  }
  if (cost !== undefined) {
    product.cost = parseFloat(cost);
  }
  if (createdAt !== undefined) {
    product.createdAt = new Date(createdAt);
  }

  res.send({
    message: "Product updated successfully",
    product,
  });
});

app.patch("/products/:id/:status", (req, res) => {
  const { id, status } = req.params;

  if (!isValidStockStatus(status)) {
    return res.status(400).send({
      message:
        "Invalid stock status. Must be 'in-stock', 'low-stock', or 'out-of-stock'",
    });
  }

  const product = findProductById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with ID ${id} is not available`,
    });
  }

  product.stockStatus = status;

  res.send({
    message: "Product stock status updated successfully",
    product,
  });
});

app.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex((product) => product.id == id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: `Product with ID ${id} not found`,
    });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];
  res.json({
    message: "Product deleted successfully",
    deletedProduct,
  });
});

app.listen(3000, () => {
  console.log("server has started on port 3000");
});

module.exports = app;
