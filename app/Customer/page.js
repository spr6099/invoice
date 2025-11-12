"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";

const page = () => {
  const [customer, setCustomer] = useState("");
  const [discount, setDiscount] = useState("");
  const [product, setproduct] = useState("");
  const [amount, setamount] = useState("");
  const [products, setproducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("/api/master");
      setproducts(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addData = async () => {
    if (!customer || !product || !amount) {
      alert("Please fill all required fields!");
      return;
    }
    try {
      const res = await axios.post("/api/customer", {
        customer,
        product,
        discount: Number(discount),
        amount: Number(amount),
      });
      setCustomer("");
      setDiscount("");
      setproduct("");
      setamount("");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col items-center py-8">
      <h2 className="text-2xl font-semibold mb-6">Add Customer</h2>

      <div className="flex flex-wrap gap-5 justify-center items-center">
        <div className="flex flex-col">
          <label className="font-medium mb-1">Customer Name</label>
          <input
            type="text"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            placeholder="Enter customer name"
            className="border rounded px-3 py-2"
          />
        </div>

        <div className="flex flex-col">
          <label className="font-medium mb-1">Select Product</label>
          <select
            value={product}
            onChange={(e) => setproduct(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="">-- select product --</option>
            {products.map((item, index) => (
              <option key={index} value={item.item}>
                {item.item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="font-medium mb-1">Amount</label>
          <select
            value={amount}
            onChange={(e) => setamount(e.target.value)}
            className="border rounded px-3 py-2"
            disabled={!product}
          >
            <option value="">-- select amount --</option>
            {products
              .filter((p) => p.item === product)
              .map((p, index) => (
                <option key={index} value={p.price}>
                  {p.price}
                </option>
              ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="font-medium mb-1">Discount (%)</label>
          <input
            type="number"
            value={discount}
            placeholder="%"
            onChange={(e) => setDiscount(e.target.value)}
            className="border rounded px-3 py-2"
          />
        </div>
      </div>

      <button
        onClick={addData}
        className="mt-6 bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded transition"
      >
        Submit
      </button>
    </div>
  );
};
export default page;
