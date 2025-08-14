"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";

export default function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/orders");
        setOrders(res.data.data);
      } catch (err) {
        setError("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="flex-col gap-4 w-full flex items-center justify-center min-h-screen">
    <div className="w-20 h-20 border-4 border-transparent text-[var(--blue)] text-4xl animate-spin flex items-center justify-center border-t-[var(--blue)] rounded-full">
      <div className="w-16 h-16 border-4 border-transparent text-[var(--green)] text-2xl animate-spin flex items-center justify-center border-t-[var(--green)] rounded-full"></div>
    </div>
  </div>;
  if (error) return <p className="text-center text-[var(--red)] my-8">{error}</p>;

  return (
    <div className="px-4 md:px-8 py-8 md:py-12">
      <h2 className="text-2xl font-bold mb-6 text-[var(--deep-blue)] text-center">
        All Orders
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => (
          <Link
            key={order._id}
            href={`/all-orders/${order.workflowId}`}
            className="border border-[var(--light-gray)] rounded-lg p-4 shadow hover:shadow-lg transition duration-200 bg-[var(--white)]"
          >
            <h3 className="text-lg font-semibold text-[var(--blue)]">
              Order ID: {order._id}
            </h3>
            <p className="text-[var(--dark-gray)]">Product: {order.productId}</p>
            <p className="text-[var(--dark-gray)]">Quantity: {order.quantity}</p>
            <p className="text-[var(--blue)]">Address: {order.customerAddress}</p>
            <p
              className={`font-medium mt-2 ${order.status === "COMPLETED"
                  ? "text-[var(--green)]"
                  : order.status === "FAILED"
                    ? "text-[var(--red)]"
                    : "text-[var(--yellow)]"
                }`}
            >
              Status: {order.status}
            </p>
            <p className="text-sm text-[var(--gray)] mt-1">
              Created: {new Date(order.createdAt).toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
