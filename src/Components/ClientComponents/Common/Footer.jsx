"use client";

import Link from "next/link";
import { FaHome, FaListAlt, FaInfoCircle, FaEnvelope, FaRegListAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[var(--deep-blue)] text-[var(--white)] py-6 mt-12">
      <div className="px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Name */}
        <h2 className="text-lg font-bold tracking-wide flex items-center gap-2">
          🛒 OrderFlow System
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-sm">
          <Link
            href="/"
            className="flex items-center gap-2 hover:text-[var(--yellow)] transition-colors duration-200"
          >
            <FaHome /> Home
          </Link>
          <Link
            href="/all-orders"
            className="flex items-center gap-2 hover:text-[var(--yellow)] transition-colors duration-200"
          >
            <FaListAlt /> All Orders
          </Link>
          <Link
            href="/orders"
            className="flex items-center gap-2 hover:text-[var(--yellow)] transition-colors duration-200"
          >
            <FaRegListAlt /> Create Order
          </Link>
          <Link
            href="/about"
            className="flex items-center gap-2 hover:text-[var(--yellow)] transition-colors duration-200"
          >
            <FaInfoCircle /> About
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 hover:text-[var(--yellow)] transition-colors duration-200"
          >
            <FaEnvelope /> Contact
          </Link>
        </nav>

        {/* Copyright */}
        <p className="text-xs text-[var(--light-gray)]">
          © {new Date().getFullYear()} OrderFlow. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
