import React from "react";
import { Table, Button } from "react-bootstrap";
import { motion } from "framer-motion";

const poData = [
  {
    name: "GROWW",
    company: "Groww (Billionbrains Garage Ventures)",
    date: "4th — 7th Nov",
    price: "95 - 100",
    minAmount: 15000,
    qty: "150 Qty.",
    status: "Apply",
  },
  {
    name: "PINELABS",
    company: "Pine Labs",
    date: "7th — 11th Nov",
    price: "210 - 221",
    minAmount: 14807,
    qty: "67 Qty.",
    status: "Pre-apply",
  },
  {
    name: "ORKLAINDIA",
    company: "Orkla India",
    date: "29th — 31st Oct",
    price: "695 - 730",
    minAmount: 14600,
    qty: "20 Qty.",
    status: "Closed",
  },
  // New rows added
  {
    name: "FINBUD SME",
    company: "Finbud Financial Services",
    date: "6th — 10th Nov",
    price: "140 - 142",
    minAmount: 284000,
    qty: "2000 Qty.",
    status: "Upcoming",
  },
  {
    name: "JAYESH SME",
    company: "Jayesh Logistics",
    date: "27th — 29th Oct",
    price: "116 - 122",
    minAmount: 244000,
    qty: "2000 Qty.",
    status: "Closed",
  },
  {
    name: "SHETHJI SME",
    company: "Shreeji Global FMCG",
    date: "4th — 7th Nov",
    price: "120 - 125",
    minAmount: 250000,
    qty: "2000 Qty.",
    status: "Apply",
  },
];

const POsTable = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-3"
    >
      <h4 className="mb-3">POs (Public Offers)</h4>
      <Table striped bordered hover responsive>
        <thead>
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
                {po.name} <br />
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
                >
                  {po.status}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      {poData.length === 0 && (
        <div className="text-center text-muted p-5">
          There are no active IPO/PO applications.
        </div>
      )}
    </motion.div>
  );
};

export default POsTable;
