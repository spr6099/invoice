import mongoose, { Schema, models } from "mongoose";

const customerSchema = new Schema(
  {
    customer: { type: String, required: true },
    product: { type: String, required: true },
    discount: { type: Number, required: true },
    amount: { type: Number, required: true },
  },
  { timestamps: true }
);

const Customer = models.Customer || mongoose.model("Customer", customerSchema);
export default Customer;
