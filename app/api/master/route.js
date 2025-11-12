import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import Items from "../../../models/Item";
export async function POST(req) {
  try {
    await connectDB();
    console.log();
    const { item, price } = await req.json();

    if (!item || !price) {
      return NextResponse.json(
        { error: "item and price are required." },
        { status: 400 }
      );
    }

    const newItem = new Items({ item, price });
    await newItem.save();

    return NextResponse.json(
      { message: "Item saved successfully", item: newItem },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const data = await Items.find();
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
