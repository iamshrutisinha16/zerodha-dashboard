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
      transition={{ duration: 0.6 }}
    >
      <div className="port-card p-3 rounded shadow-sm bg-white">

        {/* Portfolio Summary */}
        <div className="mb-4">
          <div className="text-small text-muted-2">Portfolio Value</div>
          <div className="fw-bold fs-4">₹{totalLTP.toLocaleString()}</div>
        </div>

        <div className="d-flex justify-content-between mb-4">
          <div>
            <div className="text-small text-muted-2">Invested</div>
            <div>₹{totalInvested.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-small text-muted-2">P&L</div>
            <div className={totalPnl >= 0 ? "text-success fw-semibold" : "text-danger fw-semibold"}>
              ₹{totalPnl.toLocaleString()} ({((totalPnl / totalInvested) * 100).toFixed(2)}%)
            </div>
          </div>
        </div>

        <hr />

        {/* Individual Holdings */}
        <div className="portfolio-holdings">
          {portfolioData.map((p) => {
            const ltpTotal = p.ltp * p.qty;
            const pnl = ltpTotal - p.avg * p.qty;
            const pnlPercent = ((p.ltp - p.avg) / p.avg) * 100;

            return (
              <div
                key={p.symbol}
                className="d-flex justify-content-between align-items-center mb-3 p-3 rounded hover-shadow"
                style={{ background: "#f9f9f9" }}
              >
                <div>
                  <div className="fw-semibold">{p.symbol}</div>
                  <div className="text-small text-muted-2">
                    Qty: {p.qty} • Avg ₹{p.avg.toLocaleString()} • LTP ₹{p.ltp.toLocaleString()} • P&L ₹{pnl.toLocaleString()} ({pnlPercent.toFixed(2)}%)
                  </div>
                  {/* Mini progress bar */}
                  <div className="progress mt-1" style={{ height: 5, borderRadius: 5 }}>
                    <div
                      className={pnl >= 0 ? "bg-success" : "bg-danger"}
                      role="progressbar"
                      style={{ width: `${Math.min(Math.abs(pnlPercent), 100)}%` }}
                    ></div>
                  </div>
                </div>
                <div className={pnl >= 0 ? "text-success fw-semibold" : "text-danger fw-semibold"}>
                  ₹{pnl.toLocaleString()} ({pnlPercent.toFixed(2)}%)
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioSummary;
