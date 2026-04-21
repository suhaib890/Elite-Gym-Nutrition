import Product from "../models/Product.js";
import products from "../data/products.js";

export default async function seedProducts() {
  const productCount = await Product.countDocuments();

  if (productCount > 0) {
    return;
  }

  await Product.insertMany(products);
}
