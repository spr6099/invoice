"use client";

import axios from "axios";
import React, { useState } from "react";

const page = () => {
  const [item, setitem] = useState("");
  const [price, setprice] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/master/", {
        item,
        price: Number(price),
      });
      setitem("");
      setprice("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <h2 className="text-xl font-semibold">Add Item</h2>
      <div className="flex gap-2">
        <input
          type="text"
          value={item}
          placeholder="Enter item name"
          onChange={(e) => setitem(e.target.value)}
          className="border px-3 py-2 rounded-md"
        />
        <input
          type="number"
          value={price}
          placeholder="Enter price"
          onChange={(e) => setprice(e.target.value)}
          className="border px-3 py-2 rounded-md"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 text-white rounded-md transition"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default page;
