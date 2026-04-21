import mongoose from "mongoose";

const planItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    quantity: {
      type: Number,
      default: 1,
      min: 1
    }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, default: "Guest User" },
    goalPreference: {
      type: String,
      enum: ["weight-loss", "muscle-build", "weight-gain", "balanced"],
      default: "balanced"
    },
    plan: [planItemSchema]
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
