import React from "react";
import { Form, ListGroup } from "react-bootstrap";
import { FiPlus } from "react-icons/fi";
import watchlistData from "../data/watchlistData";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="px-2 pb-2">
        <Form.Control size="sm" placeholder="Search & add (INFY, RELIANCE...)" />
      </div>

      <div className="px-2 mb-2 d-flex justify-content-between align-items-center">
        <small className="text-muted">Watchlist 1 (6 / 250)</small>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => alert("Add watchlist")}
        >
          <FiPlus />
        </button>
      </div>

      <ListGroup variant="flush">
        {watchlistData.map((s) => (
          <ListGroup.Item key={s.symbol} className="stock-item" action>
            <div>
              <div className="fw-semibold">{s.symbol}</div>
              <div className="meta">{s.exchange}</div>
            </div>
            <div className="text-end">
              <div
                className={
                  s.change >= 0 ? "text-success fw-semibold" : "text-danger fw-semibold"
                }
              >
                ₹{s.price.toFixed(2)}
              </div>
              <div
                className={
                  s.change >= 0 ? "text-success text-small" : "text-danger text-small"
                }
              >
                {s.change >= 0 ? `+${s.change.toFixed(2)}%` : `${s.change.toFixed(2)}%`}
              </div>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <div className="px-2 mt-3">
        <button
          className="btn btn-sm btn-outline-primary w-100"
          onClick={() => navigate("/orders")}
        >
          View Orders
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
