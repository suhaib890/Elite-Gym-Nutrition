import Product from "../models/Product.js";

export async function listProducts(req, res) {
  const filter = {};

  if (req.query.goal) {
    filter.goal = req.query.goal;
  }

  const products = await Product.find(filter).sort({ featured: -1, createdAt: -1 });

  res.json({
    total: products.length,
    products
  });
}
