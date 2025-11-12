"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";

const page = () => {
  const [user, setuser] = useState("");
  const [bill, setbill] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get("/api/customer");
      setbill(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Customer Bills</h2>

      <div className="mb-6">
        <p className="mb-2 font-medium">Select Customer</p>
        <select
          className="border rounded px-3 py-2"
          onChange={(e) => setuser(e.target.value)}
        >
          <option value="">-- Choose Customer --</option>

          {[...new Set(bill.map((item) => item.customer))].map(
            (name, index) => (
              <option key={index} value={name}>
                {name}
              </option>
            )
          )}
        </select>
      </div>

      <table className=" w-full border text-center mb-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">sl no</th>
            <th className="border px-3 py-2">customer name</th>
            <th className="border px-3 py-2">Product</th>
            <th className="border px-3 py-2">Amount</th>
            <th className="border px-3 py-2">diisc%</th>
            <th className="border px-3 py-2">disc Amount</th>
            <th className="border px-3 py-2">LAst Price</th>
          </tr>
        </thead>

        <tbody>
          {bill
            .filter((item) => item.customer === user)
            .map((item, index) => (
              <tr key={index}>
                <td className="border px-3 py-2">{item.customer}</td>
                <td className="border px-3 py-2">{index + 1}</td>
                <td className="border px-3 py-2">{item.product}</td>
                <td className="border px-3 py-2">{item.amount}</td>
                <td className="border px-3 py-2">{item.discount}%</td>
                <td className="border px-3 py-2">
                  {(item.amount * item.discount) / 100}
                </td>
                <td className="border px-3 py-2">
                  {item.amount - (item.amount * item.discount) / 100}
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {user && (
        <div className="border-t pt-4 space-y-2 text-lg">
          <p>
            <strong>Total Amount: </strong>
            {bill
              .filter((item) => item.customer === user)
              .map((item, index) => item.amount)
              .reduce((sum, val) => sum + val, 0)}
          </p>

          <p>
            <strong>Total Discount: </strong>
            {bill
              .filter((item) => item.customer === user)
              .map((item, index) => (item.amount * item.discount) / 100)
              .reduce((sum, val) => sum + val, 0)}
          </p>
          <p>
            <strong>Final Amount: </strong>
            {bill
              .filter((item) => item.customer === user)
              .map(
                (item, index) =>
                  item.amount - (item.amount * item.discount) / 100
              )
              .reduce((sum, val) => sum + val, 0)}
          </p>
        </div>
      )}
    </div>
  );
};

export default page;
