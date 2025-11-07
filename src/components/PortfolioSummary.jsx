import React from "react";
import { motion } from "framer-motion";
import portfolioData from "../data/portfolioData";

const PortfolioSummary = () => {
  const totalInvested = portfolioData.reduce((sum, p) => sum + p.avg * p.qty, 0);
  const totalLTP = portfolioData.reduce((sum, p) => sum + p.ltp * p.qty, 0);
  const totalPnl = totalLTP - totalInvested;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-100"
    >
      <div
        className="p-3 rounded shadow-sm"
        style={{
          backgroundColor: "#fff",
          border: "1px solid #e6e6e6",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {/* Portfolio Summary Header */}
        <div className="mb-4 text-center text-md-start">
          <div style={{ fontSize: "0.85rem", color: "#6c757d" }}>Portfolio Value</div>
          <div style={{ fontWeight: 600, fontSize: "1.5rem" }}>
            ₹{totalLTP.toLocaleString()}
          </div>
        </div>

        {/* Invested & P&L */}
        <div className="d-flex justify-content-between flex-wrap mb-4" style={{ gap: "1rem" }}>
          <div>
            <div style={{ fontSize: "0.85rem", color: "#6c757d" }}>Invested</div>
            <div>₹{totalInvested.toLocaleString()}</div>
          </div>
          <div className="text-md-end">
            <div style={{ fontSize: "0.85rem", color: "#6c757d" }}>P&L</div>
            <div
              style={{
                color: totalPnl >= 0 ? "#28a745" : "#dc3545",
                fontWeight: 600,
              }}
            >
              ₹{totalPnl.toLocaleString()} (
              {((totalPnl / totalInvested) * 100).toFixed(2)}%)
            </div>
          </div>
        </div>

        <hr />

        {/* Individual Holdings */}
        <div>
          {portfolioData.map((p) => {
            const ltpTotal = p.ltp * p.qty;
            const pnl = ltpTotal - p.avg * p.qty;
            const pnlPercent = ((p.ltp - p.avg) / p.avg) * 100;

            return (
              <div
                key={p.symbol}
                className="d-flex justify-content-between align-items-center flex-wrap mb-3 p-2 rounded"
                style={{
                  backgroundColor: "#f8f9fa",
                  gap: "0.5rem",
                }}
              >
                <div style={{ flex: 1, minWidth: "220px" }}>
                  <div style={{ fontWeight: 600 }}>{p.symbol}</div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "#6c757d",
                      wordWrap: "break-word",
                    }}
                  >
                    Qty: {p.qty} • Avg ₹{p.avg.toLocaleString()} • LTP ₹
                    {p.ltp.toLocaleString()} • P&L ₹{pnl.toLocaleString()} (
                    {pnlPercent.toFixed(2)}%)
                  </div>
                  <div className="progress mt-1" style={{ height: 6, borderRadius: 4 }}>
                    <div
                      className={pnl >= 0 ? "bg-success" : "bg-danger"}
                      role="progressbar"
                      style={{ width: `${Math.min(Math.abs(pnlPercent), 100)}%` }}
                    ></div>
                  </div>
                </div>
                <div
                  style={{
                    color: pnl >= 0 ? "#28a745" : "#dc3545",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  ₹{pnl.toLocaleString()} ({pnlPercent.toFixed(2)}%)
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Responsive fine-tuning */}
      <style>{`
        @media (max-width: 768px) {
          .p-3 {
            padding: 1rem !important;
          }
          .progress {
            height: 5px !important;
          }
          .d-flex.justify-content-between {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }

        @media (max-width: 576px) {
          .p-3 {
            padding: 0.75rem !important;
          }
          .rounded {
            border-radius: 8px !important;
          }
          .text-md-end {
            text-align: start !important;
          }
          div[style*="font-size: 1.5rem"] {
            font-size: 1.2rem !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default PortfolioSummary;
