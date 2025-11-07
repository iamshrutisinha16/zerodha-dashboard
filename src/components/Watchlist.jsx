import React, { useState } from "react";
import { Nav, Form, InputGroup, Row, Col } from "react-bootstrap";
import StockRow from "./StockRow";
import watchlistData from "../data/watchlistData";

const Watchlist = () => {
  const [activeTab, setActiveTab] = useState("Watchlist 1");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStocks = watchlistData.filter((stock) =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="watchlist-wrapper"
      style={{
        background: "#f9fafb",
        borderLeft: "1px solid #e6e6e6",
        height: "100%",
        padding: "10px 0 0 0", // remove side padding
      }}
    >
      {/* Tabs */}
      <Nav
        variant="tabs"
        defaultActiveKey="Watchlist 1"
        className="flex-wrap mb-2"
        style={{ borderBottom: "1px solid #e4e4e4", paddingLeft: "10px" }}
      >
        {["Watchlist 1", "Watchlist 2", "Watchlist 3"].map((tab) => (
          <Nav.Item key={tab}>
            <Nav.Link
              eventKey={tab}
              active={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`fw-semibold ${
                activeTab === tab ? "text-primary" : "text-muted"
              }`}
              style={{
                fontSize: "14px",
                padding: "6px 12px",
                border: "none",
                background: "transparent",
              }}
            >
              {tab}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      {/* Search Bar */}
      <Row className="g-2 mb-2" style={{ paddingLeft: "10px", paddingRight: "10px" }}>
        <Col xs={12} sm={10} md={8}>
          <InputGroup size="sm">
            <InputGroup.Text
              style={{
                padding: "6px 10px",
                background: "#f0f2f5",
                border: "1px solid #ddd",
              }}
            >
              🔍
            </InputGroup.Text>
            <Form.Control
              placeholder="Search & add"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: "6px",
                fontSize: "14px",
                background: "#fff",
                border: "1px solid #ddd",
              }}
            />
            <InputGroup.Text
              style={{
                padding: "6px 10px",
                background: "#f0f2f5",
                border: "1px solid #ddd",
              }}
            >
              ⚙️
            </InputGroup.Text>
          </InputGroup>
        </Col>
      </Row>

      {/* Stocks List */}
      <div
        style={{
          maxHeight: "calc(100vh - 140px)", // adjust for tabs + search
          overflowY: "auto",
          scrollbarWidth: "thin",
          paddingLeft: "10px",
          paddingRight: "10px",
        }}
      >
        {filteredStocks.length > 0 ? (
          filteredStocks.map((stock) => (
            <StockRow key={stock.symbol} stock={stock} />
          ))
        ) : (
          <p
            style={{
              textAlign: "center",
              color: "#888",
              marginTop: "12px",
              fontSize: "14px",
            }}
          >
            No stocks found
          </p>
        )}
      </div>

      {/* CSS Styling */}
      <style>{`
        .watchlist-wrapper {
          backdrop-filter: blur(4px);
          width: 100%;
        }

        .nav-tabs .nav-link.active {
          color: #007bff !important;
          border-bottom: 2px solid #007bff !important;
        }

        .nav-tabs .nav-link {
          color: #777 !important;
          font-weight: 500;
          border: none !important;
        }

        .stock-row {
          border-bottom: 1px solid #f0f0f0 !important;
          background: transparent !important;
        }

        @media (max-width: 576px) {
          .nav-link {
            font-size: 13px !important;
            padding: 4px 8px !important;
          }
          .form-control,
          .input-group-text {
            font-size: 13px !important;
          }
          .watchlist-wrapper {
            padding-left: 5px;
            padding-right: 5px;
            background: #fff;
            border-left: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Watchlist;
