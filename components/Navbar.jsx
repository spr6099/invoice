import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-center items-center gap-6 py-4 bg-gray-900/95 shadow-md">
      <Link
        href="/Masters"
        className="text-white font-semibold hover:text-gray-200 transition"
      >
        Master
      </Link>
      <Link
        href="/Customer"
        className="text-white font-semibold hover:text-gray-200 transition"
      >
        Customer
      </Link>
      <Link
        href="/Bills"
        className="text-white font-semibold hover:text-gray-200 transition"
      >
        Bills
      </Link>
    </nav>
  );
};

export default Navbar;
