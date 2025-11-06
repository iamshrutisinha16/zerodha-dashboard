import React from "react";
import { Card } from "react-bootstrap";
import { motion } from "framer-motion";

const ChartSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="chart-card p-3">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div>
            <div className="text-muted text-small">TCS • NSE</div>
            <h5 className="mb-0">
              TCS <small className="text-muted">₹2989.80</small>
            </h5>
          </div>
          <div className="text-end">
            <div className="text-success fw-semibold">+16.20</div>
            <div className="text-small text-muted-2">+0.54%</div>
          </div>
        </div>

        <img
          src="/assets/chart1.png"
          alt="chart"
          style={{
            width: "100%",
            height: 340,
            objectFit: "contain",
            borderRadius: 6,
          }}
        />
      </Card>
    </motion.div>
  );
};

export default ChartSection;
