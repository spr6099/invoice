import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import Customer from "../../../models/customerModel";

export async function POST(req) {
  try {
    await connectDB();
    const { customer, discount, product, amount } = await req.json();
    console.log(customer, discount, product, amount)
    if (!customer || !discount || !product || !amount) {
      return NextResponse.json({ error: " missing fields." }, { status: 400 });
    }
    const newBill = new Customer({
      customer,
      discount: Number(discount) || 0,
      product,
      amount: Number(amount),
    });

    
    await newBill.save();

    return NextResponse.json(
      { message: "Item saved successfully", data: newBill },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const data = await Customer.find();
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
