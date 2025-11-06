import React, { useState } from "react";
import { Container, Row, Col, Nav, Dropdown } from "react-bootstrap";
import { FiBell, FiShoppingCart, FiUser } from "react-icons/fi";

const Topbar = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const navItems = [
    { name: "Dashboard", link: "/" },
    { name: "Orders", link: "/orders" },
    { name: "Portfolio", link: "/portfolio" },
    { name: "Funds", link: "/funds" },
    { name: "Bids", link: "/bids" },
    { name: "Settings", link: "/settings" },
  ];

  return (
    <div className="topbar shadow-sm bg-white">
      <Container fluid>
        <Row className="align-items-center py-2">
          {/* --- Left Section (Logo + Indices) --- */}
          <Col md={3} className="d-flex align-items-center text-small text-muted-2">
            <img
              src="https://kite.zerodha.com/static/images/kite-logo.svg"
              alt="Logo"
              style={{ width: 28, height: 28, marginRight: 12, cursor: "pointer" }}
              onClick={() => (window.location.href = "/")}
            />
            <div className="me-3">
              <small className="text-muted-2">NIFTY 50</small>
              <br />
              <strong>25,597.65</strong>{" "}
              <span className="text-danger">-0.64%</span>
            </div>
            <div>
              <small className="text-muted-2">BANK NIFTY</small>
              <br />
              <strong>47,920.10</strong>{" "}
              <span className="text-success">+0.18%</span>
            </div>
          </Col>

          {/* --- Center Navigation --- */}
          <Col md={6} className="d-flex justify-content-center">
            <Nav className="gap-2">
              {navItems.map((item) => (
                <Nav.Link
                  key={item.name}
                  href={item.link}
                  onClick={() => setActiveTab(item.name)}
                  className={`fw-semibold nav-link-sm ${
                    activeTab === item.name ? "text-orange" : "text-dark"
                  }`}
                  style={{
                    borderBottom:
                      activeTab === item.name
                        ? "2px solid orange"
                        : "2px solid transparent",
                    transition: "0.2s ease",
                    padding: "6px 10px",
                  }}
                >
                  {item.name}
                </Nav.Link>
              ))}
            </Nav>
          </Col>

          {/* --- Right Section (Icons + User Dropdown) --- */}
          <Col md={3} className="d-flex justify-content-end align-items-center">
            <FiShoppingCart className="me-3 text-muted" size={18} />
            <FiBell className="me-3 text-muted" size={18} />

            <Dropdown align="end">
              <Dropdown.Toggle
                variant="light"
                id="dropdown-user"
                className="d-flex align-items-center border rounded px-3 py-1 bg-light"
              >
                <FiUser className="me-2 text-muted" size={16} />
                <strong className="small">TZW911</strong>
              </Dropdown.Toggle>

              <Dropdown.Menu className="shadow-sm">
                <Dropdown.Item>Privacy mode</Dropdown.Item>
                <Dropdown.Item>Console</Dropdown.Item>
                <Dropdown.Item>Coin</Dropdown.Item>
                <Dropdown.Item>Support</Dropdown.Item>
                <Dropdown.Item>Invite friends</Dropdown.Item>
                <Dropdown.Item>Keyboard shortcuts</Dropdown.Item>
                <Dropdown.Item>User manual</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item className="text-danger fw-semibold">
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Topbar;
