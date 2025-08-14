"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

export default function OrderStatus() {
  const { workflowId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/v1/orders/${workflowId}`);
        setOrder(res.data.data);
      } catch (err) {
        setError(err.response.data.message || "Failed to fetch order status");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [workflowId]);

  if (loading) return <p className="text-center text-lg">Loading order details...</p>;
  if (error) return <p className="text-center text-[var(--red)] my-8">{error}</p>;

  return (
    <div className="px-4 md:px-8 py-8 md:py-12 max-w-2xl mx-auto bg-[var(--white)] rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-[var(--deep-blue)]">Order Status</h2>
      <p className="mb-2"><strong>Workflow ID:</strong> {order.workflowId}</p>
      <p className="mb-2"><strong>Product:</strong> {order.productId}</p>
      <p className="mb-2"><strong>Quantity:</strong> {order.quantity}</p>
      <p className="mb-2"><strong>Status:</strong> {order.status}</p>

      {order.inventoryResult && (
        <div className="mt-4">
          <h3 className="font-semibold">Inventory:</h3>
          <pre className="bg-[var(--light-gray)] p-2 rounded">{JSON.stringify(order.inventoryResult, null, 2)}</pre>
        </div>
      )}

      {order.paymentResult && (
        <div className="mt-4">
          <h3 className="font-semibold">Payment:</h3>
          <pre className="bg-[var(--light-gray)] p-2 rounded">{JSON.stringify(order.paymentResult, null, 2)}</pre>
        </div>
      )}

      {order.shippingResult && (
        <div className="mt-4">
          <h3 className="font-semibold">Shipping:</h3>
          <pre className="bg-[var(--light-gray)] p-2 rounded">{JSON.stringify(order.shippingResult, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
