const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    pname: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["fruit", "vegetable", "oil seed", "grain", "legume"],
    },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    remain_quantity: { type: Number, required: true },
    image: { type: String, required: true },
    description: { type: String, required: true },
    purchase_date: { type: Date, default: Date.now },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "registration",
      required: true,
    },
  },
  { timestamps: true }
);

const productTable = mongoose.model("product", productSchema);

module.exports = productTable;
