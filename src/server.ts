import express from "express";

const PORT = 3333;

const app = express()

app.use(express.json());

app.get("/products", (req, res) => {
  const { page, limit } = req.query;

  // /products?page=1&limit=10
  return res.send(`Página ${page} - Exibindo ${limit} produtos por página`);
});

app.post("/products", (req, res) => {
  const { name, price } = req.body;
  // return res.send(`Produto ${name} com preço ${price} foi criado com sucesso`);
  res.status(201).json({ name, price });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
