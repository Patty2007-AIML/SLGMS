import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, Table, Button, Loader, Modal } from "../../components/ui";

const CustomerRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    axios.get("/api/customer-requests").then((res) => {
      setRequests(res.data);
      setLoading(false);
    });
  }, []);

  const handleView = (req) => {
    setSelectedRequest(req);
    setModalOpen(true);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Customer Requests</h1>
      <Card className="glassmorphism">
        {loading ? (
          <Loader />
        ) : (
          <Table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Request</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.customerName}</td>
                  <td>{r.request}</td>
                  <td>{new Date(r.date).toLocaleString()}</td>
                  <td>
                    <Button onClick={() => handleView(r)} size="sm">View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        {selectedRequest && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Request Details</h2>
            <pre className="bg-gray-100 p-2 rounded text-xs overflow-x-auto">
              {JSON.stringify(selectedRequest, null, 2)}
            </pre>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CustomerRequests;
