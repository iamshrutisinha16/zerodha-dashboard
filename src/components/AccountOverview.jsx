import React from "react";
import { Card, Row, Col } from "react-bootstrap";

const AccountOverview = () => {
  return (
    <div className="mb-3">
      <h5
        className="fw-semibold mb-3 text-center text-md-start"
        style={{ fontSize: "1.1rem" }}
      >
        Hi, Shruti
      </h5>

      {/* ✅ Combined Box for Equity & Commodity */}
      <Card
        className="p-3 shadow-sm rounded"
        style={{
          border: "1px solid #e6e6e6",
          backgroundColor: "#fff",
        }}
      >
        <Row className="g-3">
          {/* --- Equity Section --- */}
          <Col md={6} xs={12}>
            <div
              className="p-2 rounded h-100"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              <h6 className="fw-semibold mb-2">Equity</h6>
              <div className="small text-muted">Margin available: 0</div>
              <div className="small text-muted">Margins used: 0</div>
              <div className="small text-muted">Opening balance: 0</div>

              <div className="mt-3 d-flex justify-content-between flex-wrap">
                <span
                  style={{
                    color: "#0d6efd",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  Console
                </span>
                <span
                  style={{
                    color: "#0d6efd",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  View statement
                </span>
              </div>
            </div>
          </Col>

          {/* --- Commodity Section --- */}
          <Col md={6} xs={12}>
            <div
              className="p-2 rounded h-100"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              <h6 className="fw-semibold mb-2">Commodity</h6>
              <div className="small text-muted">Margin available: 0</div>
              <div className="small text-muted">Margins used: 0</div>
              <div className="small text-muted">Opening balance: 0</div>

              <div className="mt-3 d-flex justify-content-between flex-wrap">
                <span
                  style={{
                    color: "#0d6efd",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  Console
                </span>
                <span
                  style={{
                    color: "#0d6efd",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  View statement
                </span>
              </div>
            </div>
          </Col>
        </Row>
      </Card>

      {/* ✅ Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .card {
            padding: 1rem !important;
          }
          h6 {
            font-size: 1rem !important;
          }
          .small.text-muted {
            font-size: 0.85rem !important;
          }
          span {
            font-size: 0.85rem !important;
          }
        }

        @media (max-width: 480px) {
          .card {
            padding: 0.75rem !important;
          }
          h5 {
            font-size: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AccountOverview;
