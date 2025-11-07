import React from "react";
import { Form, ListGroup } from "react-bootstrap";
import { FiPlus } from "react-icons/fi";
import watchlistData from "../data/watchlistData";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <>
      {/* BACKDROP (for mobile) */}
      <div
        className={`sidebar-backdrop ${isOpen ? "show" : ""}`}
        onClick={toggleSidebar}
      ></div>

      {/* SIDEBAR */}
      <aside
        className={`sidebar bg-white border-end ${isOpen ? "open" : ""}`}
        style={{
          width: "280px",
          height: "100vh",
          position: "fixed",
          top: "60px",
          left: 0,
          overflowY: "auto",
          paddingTop: "10px",
          transition: "transform 0.3s ease",
          zIndex: 1000,
        }}
      >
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
            <ListGroup.Item
              key={s.symbol}
              className="stock-item d-flex justify-content-between align-items-center"
              action
            >
              <div>
                <div className="fw-semibold">{s.symbol}</div>
                <div className="meta text-muted small">{s.exchange}</div>
              </div>
              <div className="text-end">
                <div
                  className={
                    s.change >= 0
                      ? "text-success fw-semibold"
                      : "text-danger fw-semibold"
                  }
                >
                  ₹{s.price.toFixed(2)}
                </div>
                <div
                  className={
                    s.change >= 0 ? "text-success small" : "text-danger small"
                  }
                >
                  {s.change >= 0
                    ? `+${s.change.toFixed(2)}%`
                    : `${s.change.toFixed(2)}%`}
                </div>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>

        <div className="px-2 mt-3 mb-3">
          <button
            className="btn btn-sm btn-outline-primary w-100"
            onClick={() => navigate("/orders")}
          >
            View Orders
          </button>
        </div>

        {/* ✅ CSS */}
        <style>{`
          .sidebar {
            transform: translateX(0);
          }

          /* Mobile Slide Animation */
          @media (max-width: 992px) {
            .sidebar {
              width: 240px !important;
              top: 55px !important;
            }
          }

          @media (max-width: 768px) {
            .sidebar {
              top: 50px !important;
              transform: translateX(-100%);
              position: fixed !important;
              left: 0 !important;
              height: 100vh !important;
              border-right: 1px solid #ddd !important;
              z-index: 1050 !important;
              background: #fff;
              box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
            }

            .sidebar.open {
              transform: translateX(0);
            }

            .sidebar .stock-item {
              flex-direction: row !important;
              justify-content: space-between !important;
              padding: 8px 12px !important;
            }

            /* Dark overlay behind sidebar */
            .sidebar-backdrop {
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.3);
              opacity: 0;
              visibility: hidden;
              transition: all 0.3s ease;
              z-index: 1040;
            }

            .sidebar-backdrop.show {
              opacity: 1;
              visibility: visible;
            }
          }

          @media (max-width: 480px) {
            .sidebar {
              width: 210px !important;
            }

            .sidebar input,
            .sidebar button {
              font-size: 0.85rem !important;
            }

            .sidebar small {
              font-size: 0.75rem !important;
            }
          }
        `}</style>
      </aside>
    </>
  );
};

export default Sidebar;
