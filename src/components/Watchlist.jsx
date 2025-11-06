import React, { useState } from "react";
import { Card, Nav, Form, InputGroup } from "react-bootstrap";
import { motion } from "framer-motion";
import { FiSearch, FiFilter } from "react-icons/fi";
import StockRow from "./StockRow";
import watchlistData from "../data/watchlistData";

const Watchlist = () => {
  const [activeTab, setActiveTab] = useState("Watchlist 1");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter stocks based on search term
  const filteredStocks = watchlistData.filter((stock) =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow-sm border-0">
        <Card.Body>
          {/* ---------- TABS (Watchlist 1,2,3) ---------- */}
          <Nav variant="tabs" defaultActiveKey="Watchlist 1" className="mb-3">
            {["Watchlist 1", "Watchlist 2", "Watchlist 3"].map((tab) => (
              <Nav.Item key={tab}>
                <Nav.Link
                  eventKey={tab}
                  active={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>

          {/* ---------- SEARCH BAR ---------- */}
          <InputGroup className="mb-3">
            <InputGroup.Text>
              <FiSearch />
            </InputGroup.Text>
            <Form.Control
              placeholder="Search & add"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <InputGroup.Text>
              <FiFilter />
            </InputGroup.Text>
          </InputGroup>

          {/* ---------- STOCK LIST ---------- */}
          <div
            style={{
              maxHeight: "420px",
              overflowY: "auto",
            }}
          >
            {filteredStocks.length > 0 ? (
              filteredStocks.map((stock) => (
                <StockRow key={stock.symbol} stock={stock} />
              ))
            ) : (
              <p className="text-muted text-center mt-3">No stocks found</p>
            )}
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default Watchlist;
