import React, { useState } from "react";
import { Card, Input, Button, Loader, Modal } from "../../components/ui";

const PaymentManagement = () => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");
    try {
      // Replace with real payment API integration
      await new Promise((res) => setTimeout(res, 1500));
      setModalOpen(true);
    } catch (e) {
      setError("Payment failed");
    }
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Payment Management</h1>
      <Card className="glassmorphism mb-6">
        <h2 className="font-semibold mb-2">Process Payment</h2>
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="mb-2"
        />
        <Button onClick={handlePayment} disabled={loading || !amount}>
          {loading ? <Loader size="sm" /> : "Process Payment"}
        </Button>
        {error && <div className="text-red-500 mt-2 text-sm">{error}</div>}
      </Card>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <div className="text-center p-4">Payment processed successfully!</div>
      </Modal>
    </div>
  );
};

export default PaymentManagement;
