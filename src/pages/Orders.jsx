import React from "react";
import { Table } from "react-bootstrap";
import ordersData from "../data/ordersData";

const Orders = () => {
  return (
    <div>
      <h5 className="mb-3">Orders</h5>
      <div className="bg-white p-3" style={{ borderRadius: 8, border: "1px solid #f0f0f0" }}>
        <Table bordered hover responsive className="mb-0">
          <thead className="table-light">
            <tr>
              <th>#</th><th>Symbol</th><th>Type</th><th>Qty</th><th>Price</th><th>Status</th><th>Date</th>
            </tr>
          </thead>
          <tbody>
            {ordersData.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.symbol}</td>
                <td className={o.type === "BUY" ? "text-success" : "text-danger"}>{o.type}</td>
                <td>{o.qty}</td>
                <td>₹{o.price}</td>
                <td>{o.status}</td>
                <td>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default Orders;
