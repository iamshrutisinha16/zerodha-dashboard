import React from "react";
import { Table } from "react-bootstrap";
import ordersData from "../data/ordersData";

const Orders = () => {
  return (
    <div
      className="orders-page"
      style={{
        marginLeft: "280px",
        marginTop: "5px",
        padding: "20px",
        backgroundColor: "#fff",
        minHeight: "100vh",
      }}
    >
      <h5 className="mb-3">Orders</h5>

      <div
        className="bg-white p-3"
        style={{
          borderRadius: 8,
          border: "1px solid #f0f0f0",
        }}
      >
        <Table bordered hover responsive className="mb-0">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Symbol</th>
              <th>Type</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {ordersData.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.symbol}</td>
                <td
                  className={
                    o.type === "BUY" ? "text-success fw-semibold" : "text-danger fw-semibold"
                  }
                >
                  {o.type}
                </td>
                <td>{o.qty}</td>
                <td>₹{o.price}</td>
                <td>{o.status}</td>
                <td>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* ✅ Responsive CSS */}
      <style>{`
        /* Tablet view (below 992px) */
        @media (max-width: 992px) {
          .orders-page {
            margin-left: 220px !important;
            padding: 16px !important;
          }
        }

        /* Mobile view (below 768px) */
        @media (max-width: 768px) {
          .orders-page {
            margin-left: 0 !important;
            margin-top: 60px !important;
            padding: 12px !important;
          }

          .orders-page h5 {
            font-size: 1rem !important;
            text-align: center !important;
            margin-bottom: 10px !important;
          }

          table {
            font-size: 0.85rem !important;
          }

          table thead {
            display: none !important;
          }

          table tbody tr {
            display: block !important;
            margin-bottom: 12px !important;
            border: 1px solid #eaeaea !important;
            border-radius: 6px !important;
            padding: 8px !important;
          }

          table tbody td {
            display: flex !important;
            justify-content: space-between !important;
            padding: 4px 8px !important;
            border: none !important;
          }

          table tbody td::before {
            content: attr(data-label);
            font-weight: 600;
            color: #555;
          }
        }

        /* Smallest devices (below 480px) */
        @media (max-width: 480px) {
          .orders-page {
            padding: 8px !important;
          }
          table tbody td {
            font-size: 0.8rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Orders;
