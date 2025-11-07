import React from "react";
import portfolioData from "../data/portfolioData";

const Portfolio = () => {
  return (
    <div
      className="portfolio-container"
      style={{
        marginLeft: "280px",
        marginTop: "5px",
        padding: "20px",
        backgroundColor: "#fff",
        minHeight: "100vh",
      }}
    >
      <h5 className="mb-3">Portfolio</h5>

      <div
        className="bg-white p-3"
        style={{
          borderRadius: 8,
          border: "1px solid #f0f0f0",
        }}
      >
        {portfolioData.map((p) => (
          <div
            key={p.symbol}
            className="d-flex justify-content-between align-items-center py-2 flex-wrap"
            style={{ borderBottom: "1px solid #f1f3f5" }}
          >
            <div className="mb-2 mb-sm-0">
              <div className="fw-semibold">{p.symbol}</div>
              <div className="text-small text-muted-2">
                {p.qty} qty • Avg ₹{p.avg}
              </div>
            </div>

            <div
              className={`fw-semibold ${
                p.pnl >= 0 ? "text-success" : "text-danger"
              }`}
            >
              ₹{p.pnl}
            </div>
          </div>
        ))}
      </div>

      <style>{`
       
        @media (max-width: 992px) {
          .portfolio-container {
            margin-left: 0 !important;
            padding: 16px;
          }
        }

        @media (max-width: 576px) {
          .portfolio-container {
            padding: 12px;
          }
          h5 {
            font-size: 1rem;
            text-align: center;
          }
          .bg-white {
            padding: 12px !important;
          }
          .fw-semibold {
            font-size: 0.9rem;
          }
          .text-small {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
