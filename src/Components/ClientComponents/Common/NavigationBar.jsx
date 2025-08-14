"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { FaBars, FaTimes, FaTruck } from "react-icons/fa";
import { PrimaryButton } from "@/Components/ReUseAbleComponents/Buttons/Buttons";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Create Order", href: "/orders" },
  { name: "All Orders", href: "/all-orders" },
];

const NavigationBar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full sticky top-0 z-50 bg-[var(--white)] shadow-lg">
      <div className="flex items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="text-xl font-bold text-[var(--green)] transition-all flex items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <FaTruck />OrderFlow
        </Link>

        <div className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-[var(--green)] text-xl transition-colors ${pathname === link.href
                ? "text-[var(--green)] font-semibold"
                : ""
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link href={"/contact"} className="hidden md:block">
          <PrimaryButton buttonName={"Contact Us"} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-[var(--primary-green)] active:bg-[var(--black)] active:text-[var(--white)] p-1 rounded"
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--white)] shadow-lg p-4 overflow-y-auto space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block hover:text-[var(--green)] transition-colors ${pathname === link.href
                ? "text-[var(--green)] font-semibold"
                : ""
                }`}
            >
              {link.name}
            </Link>
          ))}
          <Link href={"/contact"} className="md:hidden">
            <PrimaryButton buttonName={"Contact Us"} onClick={() => setMenuOpen(false)} />
          </Link>
        </div>
      )}
    </nav>
  );
};

export default NavigationBar;
