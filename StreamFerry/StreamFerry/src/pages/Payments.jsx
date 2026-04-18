import { useState } from "react";
import { createPaystackTransaction } from "../api";

export default function Payments() {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!amount) return alert("Enter amount");

    setLoading(true);
    try {
      const res = await createPaystackTransaction(amount);
      window.location.href = res.data.authorization_url;
    } catch (err) {
      alert("Payment failed");
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 max-w-md">
        <h2 className="text-xl font-bold mb-4">Make Payment</h2>

        <input
          type="number"
          placeholder="Amount (NGN)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded w-full mb-4"
        />

        <button
          onClick={handlePayment}
          disabled={loading}
          className="bg-green-600 text-white w-full p-2 rounded hover:bg-green-700 transition"
        >
          {loading ? "Processing..." : "Pay with Paystack"}
        </button>
      </div>
    </div>
  );
}