import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import Watchlist from "../components/Sidebar"; // we used Sidebar as Watchlist panel
import ChartSection from "../components/ChartSection";
import PortfolioSummary from "../components/PortfolioSummary";
import watchlistData from "../data/watchlistData";
import StockRow from "../components/StockRow";
import OrderModal from "../components/OrderModal";

const Dashboard = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStock, setModalStock] = useState(null);
  const [modalMode, setModalMode] = useState("buy");

  const handleBuy = (stock) => { setModalStock(stock); setModalMode("buy"); setModalOpen(true); };
  const handleSell = (stock) => { setModalStock(stock); setModalMode("sell"); setModalOpen(true); };

  return (
    <>
      <Row>
        <Col md={3} className="pe-3">
          {/* Sidebar already displays watchlist rows; but we also include quick actionable rows here */}
          <div className="mb-3">
            {/* Use the same list but with buy/sell buttons */}
            <div className="bg-white" style={{ borderRadius: 8, border: "1px solid #f0f0f0" }}>
              {watchlistData.map((s) => (
                <StockRow key={s.symbol} stock={s} onBuy={handleBuy} onSell={handleSell} />
              ))}
            </div>
          </div>
        </Col>

        <Col md={6}>
          <ChartSection />
        </Col>

        <Col md={3}>
          <PortfolioSummary />
        </Col>
      </Row>

      <OrderModal show={modalOpen} onHide={() => setModalOpen(false)} stock={modalStock} mode={modalMode} />
    </>
  );
};

export default Dashboard;
