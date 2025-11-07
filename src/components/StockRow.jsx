import React from "react";
import { Button } from "react-bootstrap";

const StockRow = ({ stock, onBuy, onSell }) => {
  const colorClass = stock.change >= 0 ? "text-success" : "text-danger";

  return (
    <div
      className="stock-row d-flex justify-content-between align-items-center py-2 px-2"
      style={{ borderBottom: "1px solid #f1f3f5" }}
    >
      {/* --- Left: Stock Info --- */}
      <div className="stock-info">
        <div className="fw-semibold">{stock.symbol}</div>
        <div className="text-small text-muted-2">{stock.exchange}</div>
      </div>

      {/* --- Right: Price + Buttons --- */}
      <div className="stock-actions text-end">
        <div className={`fw-semibold ${colorClass}`}>₹{stock.price}</div>
        <div className={colorClass} style={{ fontSize: 12 }}>
          {stock.change >= 0 ? `+${stock.change}` : stock.change}
        </div>

        <div className="mt-1 d-flex gap-1 justify-content-end">
          <Button
            size="sm"
            variant="outline-success"
            onClick={() => onBuy(stock)}
          >
            Buy
          </Button>
          <Button
            size="sm"
            variant="outline-danger"
            onClick={() => onSell(stock)}
          >
            Sell
          </Button>
        </div>
      </div>

      {/* ✅ Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .stock-row {
            flex-direction: column;
            align-items: flex-start !important;
            padding: 0.75rem 1rem !important;
          }
          .stock-info {
            width: 100%;
            margin-bottom: 6px;
          }
          .stock-actions {
            width: 100%;
            text-align: left !important;
          }
          .stock-actions .d-flex {
            justify-content: flex-start !important;
          }
          .stock-actions button {
            font-size: 0.8rem !important;
            padding: 2px 8px !important;
          }
        }

        @media (max-width: 480px) {
          .stock-row {
            padding: 0.5rem 0.75rem !important;
          }
          .stock-info .fw-semibold {
            font-size: 0.9rem !important;
          }
          .stock-actions .fw-semibold {
            font-size: 0.9rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default StockRow;
