import React from "react";
import { Card } from "react-bootstrap";
import { motion } from "framer-motion";

const ChartSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-100 d-flex justify-content-center px-2 px-sm-3 px-md-4"
    >
      <Card
        className="p-3 shadow-sm border-0 w-100"
        style={{
          borderRadius: "12px",
          backgroundColor: "#fff",
          maxWidth: "1000px",
        }}
      >
        {/* Stock Header Section */}
        <div
          className="d-flex justify-content-between align-items-start flex-wrap mb-3"
          style={{ gap: "0.75rem" }}
        >
          {/* Stock Info */}
          <div className="flex-grow-1">
            <div className="text-muted small">TCS • NSE</div>
            <h6 className="mb-0 fw-semibold">
              TCS{" "}
              <small className="text-muted" style={{ fontSize: "0.9rem" }}>
                ₹2989.80
              </small>
            </h6>
          </div>

          {/* Stock Change Info */}
          <div className="text-end flex-shrink-0">
            <div className="text-success fw-semibold small">+16.20</div>
            <div className="text-muted small">+0.54%</div>
          </div>
        </div>

        {/* Chart Image */}
        <div
          className="d-flex justify-content-center"
          style={{
            width: "100%",
            overflow: "hidden",
            borderRadius: "10px",
          }}
        >
          <img
            src="/assets/chart1.png"
            alt="chart"
            className="img-fluid"
            style={{
              width: "100%",
              maxWidth: "950px",
              borderRadius: "10px",
              objectFit: "contain",
            }}
          />
        </div>
      </Card>

      {/* Responsive fine-tuning */}
      <style>{`
        @media (max-width: 768px) {
          .card {
            padding: 1rem !important;
          }
          .card h6 {
            font-size: 1rem !important;
          }
          .card small {
            font-size: 0.85rem !important;
          }
        }

        @media (max-width: 576px) {
          .card {
            padding: 0.75rem !important;
          }
          .card h6 {
            font-size: 0.95rem !important;
          }
          .text-end {
            text-align: start !important;
          }
          .d-flex.flex-wrap {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default ChartSection;
