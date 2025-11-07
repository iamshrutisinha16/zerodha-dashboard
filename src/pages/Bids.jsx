import React from "react";
import { Table, Button, Card } from "react-bootstrap";

const poData = [
  { name: "GROWW", company: "Groww (Billionbrains Garage Ventures)", date: "4th — 7th Nov", price: "95 - 100", minAmount: 15000, qty: "150 Qty.", status: "Apply" },
  { name: "PINELABS", company: "Pine Labs", date: "7th — 11th Nov", price: "210 - 221", minAmount: 14807, qty: "67 Qty.", status: "Pre-apply" },
  { name: "ORKLAINDIA", company: "Orkla India", date: "29th — 31st Oct", price: "695 - 730", minAmount: 14600, qty: "20 Qty.", status: "Closed" },
  { name: "FINBUD SME", company: "Finbud Financial Services", date: "6th — 10th Nov", price: "140 - 142", minAmount: 284000, qty: "2000 Qty.", status: "Upcoming" },
  { name: "JAYESH SME", company: "Jayesh Logistics", date: "27th — 29th Oct", price: "116 - 122", minAmount: 244000, qty: "2000 Qty.", status: "Closed" },
  { name: "SHETHJI SME", company: "Shreeji Global FMCG", date: "4th — 7th Nov", price: "120 - 125", minAmount: 250000, qty: "2000 Qty.", status: "Apply" },
];

const POsTable = () => {
  return (
    <div
      className="pos-container"
      style={{
        marginLeft: "280px",
        padding: "20px",
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <h4 className="fw-semibold mb-3 text-dark text-center text-md-start">
        POs (Public Offers)
      </h4>

      {/* ✅ Desktop Table */}
      <div className="table-wrapper d-none d-md-block">
        <Table
          striped
          bordered
          hover
          responsive
          size="sm"
          className="bg-white shadow-sm rounded"
        >
          <thead className="table-light">
            <tr>
              <th>Instrument</th>
              <th>Date</th>
              <th>Price (₹)</th>
              <th>Min. Amount (₹)</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {poData.map((po, index) => (
              <tr key={index}>
                <td>
                  <strong>{po.name}</strong> <br />
                  <small className="text-muted">{po.company}</small>
                </td>
                <td>{po.date}</td>
                <td>{po.price}</td>
                <td>{po.minAmount.toLocaleString()}</td>
                <td>{po.qty}</td>
                <td>
                  <Button
                    variant={
                      po.status.toLowerCase() === "apply"
                        ? "success"
                        : po.status.toLowerCase() === "pre-apply"
                        ? "info"
                        : po.status.toLowerCase() === "upcoming"
                        ? "warning"
                        : "secondary"
                    }
                    size="sm"
                    disabled={["closed", "upcoming"].includes(po.status.toLowerCase())}
                    className="w-100 text-capitalize"
                  >
                    {po.status}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* ✅ Mobile Card Layout */}
      <div className="d-block d-md-none">
        {poData.map((po, index) => (
          <Card key={index} className="mb-3 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <strong>{po.name}</strong>
                  <div className="text-muted small">{po.company}</div>
                </div>
                <Button
                  variant={
                    po.status.toLowerCase() === "apply"
                      ? "success"
                      : po.status.toLowerCase() === "pre-apply"
                      ? "info"
                      : po.status.toLowerCase() === "upcoming"
                      ? "warning"
                      : "secondary"
                  }
                  size="sm"
                  disabled={["closed", "upcoming"].includes(po.status.toLowerCase())}
                >
                  {po.status}
                </Button>
              </div>

              <div className="small text-muted">
                <div><strong>Date:</strong> {po.date}</div>
                <div><strong>Price:</strong> ₹{po.price}</div>
                <div><strong>Min. Amount:</strong> ₹{po.minAmount.toLocaleString()}</div>
                <div><strong>Quantity:</strong> {po.qty}</div>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* ✅ Responsive CSS */}
      <style>{`
        .pos-container {
          transition: margin-left 0.3s ease;
        }

        @media (max-width: 992px) {
          .pos-container {
            margin-left: 0 !important;
            padding: 16px;
          }
        }

        @media (max-width: 576px) {
          h4 {
            font-size: 1.1rem;
            text-align: center;
          }
          .card {
            border-radius: 10px;
          }
          .card-body {
            padding: 12px 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default POsTable;
