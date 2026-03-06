const express = require("express");
const path = require("path");

const app = express();
const PORT = Number.parseInt(process.env.PORT || "3000", 10);

const productCatalog = [
  { id: 1, name: "Laptop", price: 900 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 50 }
];

const studentDirectory = [
  { id: 1, name: "Ali", semester: 5 },
  { id: 2, name: "Hassan", semester: 3 },
  { id: 3, name: "Areeba", semester: 6 },
  { id: 4, name: "Ali", semester: 7 }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/products", (_req, res) => {
  res.json(productCatalog);
});

app.get("/products/:id", (req, res) => {
  const requestedId = Number.parseInt(req.params.id, 10);
  const selectedProduct = productCatalog.find(
    (product) => product.id === requestedId
  );

  if (!selectedProduct) {
    res.status(404).send("Product not found");
    return;
  }

  res.json(selectedProduct);
});

app.get("/students", (req, res) => {
  const nameFilter = (req.query.name || "").toString().trim().toLowerCase();

  if (!nameFilter) {
    res.json(studentDirectory);
    return;
  }

  const matches = studentDirectory.filter(
    (student) => student.name.toLowerCase() === nameFilter
  );

  if (matches.length === 0) {
    res.status(404).send("No student found");
    return;
  }

  res.json(matches);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Umer Lab 6 server listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
