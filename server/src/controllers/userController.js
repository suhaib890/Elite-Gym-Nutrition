import Product from "../models/Product.js";
import User from "../models/User.js";

async function findOrCreateUser(userId) {
  let user = await User.findOne({ userId }).populate("plan.product");

  if (!user) {
    user = await User.create({ userId });
    user = await User.findOne({ userId }).populate("plan.product");
  }

  return user;
}

export async function getUser(req, res) {
  const user = await findOrCreateUser(req.params.userId);

  res.json({
    userId: user.userId,
    goalPreference: user.goalPreference,
    plan: user.plan.map((item) => ({
      product: item.product,
      quantity: item.quantity
    }))
  });
}

export async function addToPlan(req, res) {
  const { productId } = req.body;

  if (!productId) {
    return res.status(400).json({ message: "productId is required" });
  }

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const user = await findOrCreateUser(req.params.userId);
  const existingItem = user.plan.find((item) => item.product._id.toString() === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    user.plan.push({ product: product._id, quantity: 1 });
  }

  await user.save();
  await user.populate("plan.product");

  return res.status(201).json({
    message: `${product.name} added to plan`,
    plan: user.plan.map((item) => ({
      product: item.product,
      quantity: item.quantity
    }))
  });
}
