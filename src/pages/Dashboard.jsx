import React, { useState } from "react";
import { Row, Col, Container } from "react-bootstrap";
import StockRow from "../components/StockRow";
import AccountOverview from "../components/AccountOverview";
import PortfolioSummary from "../components/PortfolioSummary";
import ChartSection from "../components/ChartSection";
import OrderModal from "../components/OrderModal";
import watchlistData from "../data/watchlistData";

const Dashboard = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStock, setModalStock] = useState(null);
  const [modalMode, setModalMode] = useState("buy");

  const handleBuy = (stock) => {
    setModalStock(stock);
    setModalMode("buy");
    setModalOpen(true);
  };

  const handleSell = (stock) => {
    setModalStock(stock);
    setModalMode("sell");
    setModalOpen(true);
  };

  return (
    <Container
      fluid
      className="dashboard-container"
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
        padding: "15px",
        marginLeft: "280px",
        marginTop: "5px",
      }}
    >
      <Row className="g-3">
        
        <Col xs={12} md={4} lg={3} className="mb-3">
          <div
            className="p-3 bg-white rounded shadow-sm"
            style={{
              border: "1px solid #e6e6e6",
              height: "fit-content",
              maxHeight: "none",
              overflowY: "visible", 
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap">
              <h6 className="text-secondary fw-semibold m-0">Watchlist</h6>
              <span
                className="text-primary"
                style={{ cursor: "pointer", fontSize: 14 }}
              >
                + New group
              </span>
            </div>

            <hr className="mt-2 mb-3" style={{ color: "#f2f2f2" }} />

            <div className="watchlist-items">
              {watchlistData.map((s) => (
                <StockRow
                  key={s.symbol}
                  stock={s}
                  onBuy={handleBuy}
                  onSell={handleSell}
                />
              ))}
            </div>
          </div>
        </Col>

        <Col xs={12} md={8} lg={9}>
          <div className="mb-3">
            <AccountOverview />
          </div>

          <div className="mb-3">
            <PortfolioSummary />
          </div>

          <div className="mb-3">
            <ChartSection />
          </div>
        </Col>
      </Row>

      <OrderModal
        show={modalOpen}
        onHide={() => setModalOpen(false)}
        stock={modalStock}
        mode={modalMode}
      />
    </Container>
  );
};

export default Dashboard;
