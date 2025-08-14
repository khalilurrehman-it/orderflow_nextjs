"use client";

import { useState } from "react";
import axios from "axios";
import { ORDER_FLOW_ENDPOINTS } from "@/Axios/EndPoints";

export default function OrderForm() {
  const defaultFormState = {
    productId: "p1",
    quantity: 1,
    customerId: "",
    customerAddress: "",
  };

  const [formData, setFormData] = useState(defaultFormState);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "number" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await axios.post(ORDER_FLOW_ENDPOINTS.CREATE_ORDER, formData);

      // ✅ Reset form fields
      setFormData(defaultFormState);

      // ✅ Show success message

      setSuccessMsg(
        `✅ ${res.data.message} (Workflow ID: ${res.data.data.workflowId})`
      );

      // ✅ Hide success message after 5s
      setTimeout(() => setSuccessMsg(null), 5000);
    } catch (err) {
      // ✅ Show error message
      setErrorMsg(
        err.response?.message || "❌ Something went wrong. Please try again."
      );

      // ✅ Hide error message after 5s
      setTimeout(() => setErrorMsg(null), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 md:px-8 py-8 md:py-12 max-w-2xl mx-auto bg-[var(--white)] shadow-lg rounded-xl my-12">
      <h2 className="text-2xl font-bold mb-6 text-[var(--deep-blue)] text-center">
        Create New Order
      </h2>

      {/* Success message */}
      {successMsg && (
        <div className="mb-4 p-4 rounded-lg bg-[var(--green)] text-[var(--white)] font-medium shadow">
          {successMsg}
        </div>
      )}

      {/* Error message */}
      {errorMsg && (
        <div className="mb-4 p-4 rounded-lg bg-[var(--red)] text-[var(--white)] font-medium shadow">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product */}
        <div>
          <label className="block font-semibold text-[var(--dark-gray)] mb-1">
            Product
          </label>
          <select
            name="productId"
            value={formData.productId}
            onChange={handleChange}
            className="border border-[var(--light-gray)] p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[var(--blue)]"
          >
            <option value="p1">Product 1</option>
            <option value="p2">Product 2</option>
            <option value="p3">Product 3</option>
          </select>
        </div>

        {/* Quantity */}
        <div>
          <label className="block font-semibold text-[var(--dark-gray)] mb-1">
            Quantity
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="border border-[var(--light-gray)] p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[var(--blue)]"
            min="1"
          />
        </div>

        {/* Customer ID */}
        <div>
          <label className="block font-semibold text-[var(--dark-gray)] mb-1">
            Customer ID
          </label>
          <input
            type="text"
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            className="border border-[var(--light-gray)] p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[var(--blue)]"
          />
        </div>

        {/* Customer Address */}
        <div>
          <label className="block font-semibold text-[var(--dark-gray)] mb-1">
            Customer Address
          </label>
          <textarea
            name="customerAddress"
            value={formData.customerAddress}
            onChange={handleChange}
            className="border border-[var(--light-gray)] p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[var(--blue)]"
            rows="3"
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition duration-200 ${
            loading
              ? "bg-[var(--gray)] text-[var(--white)] cursor-not-allowed"
              : "bg-[var(--blue)] hover:bg-[var(--deep-blue)] text-[var(--white)] cursor-pointer"
          }`}
        >
          {loading ? "Submitting..." : "Submit Order"}
        </button>
      </form>
    </div>
  );
}
