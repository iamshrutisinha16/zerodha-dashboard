import React from "react";
import { Button } from "react-bootstrap";

const StockRow = ({ stock, onBuy, onSell }) => {
  const colorClass = stock.change >= 0 ? "text-success" : "text-danger";
  return (
    <div className="d-flex justify-content-between align-items-center py-2 px-2" style={{ borderBottom: "1px solid #f1f3f5" }}>
      <div>
        <div className="fw-semibold">{stock.symbol}</div>
        <div className="text-small text-muted-2">{stock.exchange}</div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div className={`fw-semibold ${colorClass}`}>₹{stock.price}</div>
        <div className={colorClass} style={{ fontSize: 12 }}>{stock.change >= 0 ? `+${stock.change}` : stock.change}</div>
        <div className="mt-1 d-flex gap-1 justify-content-end">
          <Button size="sm" variant="outline-success" onClick={() => onBuy(stock)}>Buy</Button>
          <Button size="sm" variant="outline-danger" onClick={() => onSell(stock)}>Sell</Button>
        </div>
      </div>
    </div>
  );
};

export default StockRow;
