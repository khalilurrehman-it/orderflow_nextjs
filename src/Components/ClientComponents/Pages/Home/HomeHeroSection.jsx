"use client"

import React from 'react'
import { FaBox, FaCreditCard, FaTruck } from 'react-icons/fa';

const HomeHeroSection = () => {
  return (
    <div className="px-4 md:px-8 py-8 md:py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[var(--deep-blue)] mb-6">
          Welcome to OrderFlow
        </h1>
        <p className="text-lg text-[var(--dark-gray)] mb-8 max-w-2xl mx-auto">
          Your complete order processing workflow system. Manage inventory,
          process payments, and handle shipping all in one place.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-[var(--white)] p-6 rounded-lg shadow-md hover:shadow-2xl border border-[var(--light-gray)] flex flex-col items-center">
            <div className="text-[var(--blue)] text-3xl mb-4"><FaBox /></div>
            <h3 className="text-xl font-semibold text-[var(--deep-blue)] mb-2">
              Inventory Management
            </h3>
            <p className="text-[var(--gray)]">
              Track and manage your product inventory in real-time
            </p>
          </div>

          <div className="bg-[var(--white)] p-6 rounded-lg shadow-md hover:shadow-2xl border border-[var(--light-gray)] flex flex-col items-center">
            <div className="text-[var(--green)] text-3xl mb-4">
              <FaCreditCard />
            </div>
            <h3 className="text-xl font-semibold text-[var(--deep-blue)] mb-2">
              Payment Processing
            </h3>
            <p className="text-[var(--gray)]">
              Secure and reliable payment processing for all orders
            </p>
          </div>

          <div className="bg-[var(--white)] p-6 rounded-lg shadow-md hover:shadow-2xl border border-[var(--light-gray)] flex flex-col items-center">
            <div className="text-[var(--yellow)] text-3xl mb-4">
              <FaTruck />
            </div>
            <h3 className="text-xl font-semibold text-[var(--deep-blue)] mb-2">
              Shipping Calculator
            </h3>
            <p className="text-[var(--gray)]">
              Calculate shipping costs and delivery estimates
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeHeroSection
