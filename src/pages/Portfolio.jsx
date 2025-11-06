import React from "react";
import portfolioData from "../data/portfolioData";

const Portfolio = () => {
  return (
    <div>
      <h5 className="mb-3">Portfolio</h5>
      <div className="bg-white p-3" style={{ borderRadius: 8, border: "1px solid #f0f0f0" }}>
        {portfolioData.map(p => (
          <div key={p.symbol} className="d-flex justify-content-between align-items-center py-2" style={{ borderBottom: "1px solid #f1f3f5" }}>
            <div>
              <div className="fw-semibold">{p.symbol}</div>
              <div className="text-small text-muted-2">{p.qty} qty • Avg ₹{p.avg}</div>
            </div>
            <div className={p.pnl >= 0 ? "text-success fw-semibold" : "text-danger fw-semibold"}>₹{p.pnl}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
