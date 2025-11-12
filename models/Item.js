import mongoose, { Schema, models } from "mongoose";

const itemSchema = new Schema(
  {
    item: { type: String, required: true },
    price: { type: Number, required: true,  },
  },
  { timestamps: true }
);

const Item = models.Item || mongoose.model("Item", itemSchema);
export default Item;
