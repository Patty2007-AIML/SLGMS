import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Card, Table, Button, Loader, Modal } from "../../components/ui";

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    axios.get("/api/reports").then((res) => {
      setReports(res.data);
      setLoading(false);
    });
  }, []);

  const handleView = (report) => {
    setSelectedReport(report);
    setModalOpen(true);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Reports</h1>
      <Card className="glassmorphism">
        {loading ? (
          <Loader />
        ) : (
          <Table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.type}</td>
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
        {selectedReport && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Report Details</h2>
            <pre className="bg-gray-100 p-2 rounded text-xs overflow-x-auto">
              {JSON.stringify(selectedReport, null, 2)}
            </pre>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Reports;
