import React, { useState, useEffect } from "react";
import { Container, Row, Col, Nav, Dropdown } from "react-bootstrap";
import { FiBell, FiShoppingCart, FiUser, FiMoreVertical } from "react-icons/fi";

const Topbar = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [nifty, setNifty] = useState(25597.65);
  const [bankNifty, setBankNifty] = useState(47920.1);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const randomChange = (value) => {
    const change = (Math.random() - 0.5) * 50;
    return parseFloat((value + change).toFixed(2));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setNifty((prev) => randomChange(prev));
      setBankNifty((prev) => randomChange(prev));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { name: "Dashboard", link: "/" },
    { name: "Orders", link: "/orders" },
    { name: "Portfolio", link: "/portfolio" },
    { name: "Funds", link: "/funds" },
    { name: "Bids", link: "/bids" },
    { name: "Settings", link: "/settings" },
  ];

  const formatChange = (value, prevValue) => {
    const diff = value - prevValue;
    const percent = ((diff / prevValue) * 100).toFixed(2);
    return { diff, percent };
  };

  const niftyChange = formatChange(nifty, 25597.65);
  const bankNiftyChange = formatChange(bankNifty, 47920.1);

  return (
    <div
      className="topbar shadow-sm bg-white"
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        borderBottom: "1px solid #eee",
      }}
    >
      <Container fluid className="py-2 px-2 px-sm-3">
        <Row className="align-items-center gx-2">
          {/* LEFT SECTION */}
          <Col
            xs={6}
            md={3}
            className="d-flex align-items-center justify-content-start gap-3 flex-nowrap"
          >
            <img
              src="https://kite.zerodha.com/static/images/kite-logo.svg"
              alt="Logo"
              style={{
                width: 30,
                height: 30,
                cursor: "pointer",
                flexShrink: 0,
              }}
              onClick={() => (window.location.href = "/")}
            />

            {/* Market Data (hidden on mobile) */}
            <div className="d-none d-md-flex align-items-center gap-4">
              <div>
                <small className="text-muted d-block lh-1">NIFTY 50</small>
                <div className="fw-semibold">
                  {nifty.toLocaleString()}{" "}
                  <span
                    className={niftyChange.diff >= 0 ? "text-success" : "text-danger"}
                    style={{ fontSize: "0.85rem" }}
                  >
                    {niftyChange.diff >= 0 ? "+" : ""}
                    {niftyChange.percent}%
                  </span>
                </div>
              </div>
              <div>
                <small className="text-muted d-block lh-1">BANK NIFTY</small>
                <div className="fw-semibold">
                  {bankNifty.toLocaleString()}{" "}
                  <span
                    className={
                      bankNiftyChange.diff >= 0 ? "text-success" : "text-danger"
                    }
                    style={{ fontSize: "0.85rem" }}
                  >
                    {bankNiftyChange.diff >= 0 ? "+" : ""}
                    {bankNiftyChange.percent}%
                  </span>
                </div>
              </div>
            </div>
          </Col>

          {/* CENTER NAV */}
          <Col md={6} className="d-none d-md-flex justify-content-center">
            <Nav className="gap-2 flex-nowrap">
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
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.name}
                </Nav.Link>
              ))}
            </Nav>
          </Col>

          {/* RIGHT SECTION */}
          <Col
            xs={6}
            md={3}
            className="d-flex justify-content-end align-items-center gap-3"
          >
            {/* Mobile 3-dot Menu */}
            <div className="d-md-none">
              <FiMoreVertical
                size={22}
                style={{ cursor: "pointer" }}
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              />
            </div>

            {/* Desktop User Section */}
            <div className="d-none d-md-flex align-items-center gap-3">
              <FiShoppingCart className="text-muted" size={18} />
              <FiBell className="text-muted" size={18} />
              <Dropdown align="end">
                <Dropdown.Toggle
                  variant="light"
                  id="dropdown-user"
                  className="d-flex align-items-center border rounded px-2 py-1 bg-light"
                >
                  <FiUser className="me-1 text-muted" size={15} />
                  <strong className="small user-id-text">TZW112</strong>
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
            </div>
          </Col>
        </Row>
      </Container>

      {/* ✅ Mobile Dropdown Menu */}
      {showMobileMenu && (
        <div className="mobile-menu bg-white shadow-sm border-top">
          {navItems.map((item) => (
            <div
              key={item.name}
              onClick={() => {
                window.location.href = item.link;
                setShowMobileMenu(false);
              }}
              className={`py-2 px-3 fw-semibold ${
                activeTab === item.name ? "text-orange" : "text-dark"
              }`}
              style={{
                borderBottom: "1px solid #f1f3f5",
                cursor: "pointer",
              }}
            >
              {item.name}
            </div>
          ))}
        </div>
      )}

      {/* ✅ CSS Fixes */}
      <style>{`
        .mobile-menu {
          position: absolute;
          top: 100%;
          right: 0;
          left: 0;
          z-index: 2000;
          animation: slideDown 0.2s ease;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .user-id-text {
          max-width: 60px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* Desktop alignment fix */
        @media (min-width: 992px) {
          .topbar img {
            margin-top: 2px;
          }
        }

        /* Tablet (smooth spacing and font scaling) */
        @media (max-width: 992px) {
          .topbar {
            padding: 6px 12px;
          }
          .nav-link-sm {
            font-size: 0.9rem !important;
          }
        }

        /* Mobile layout improvements */
        @media (max-width: 768px) {
          .topbar {
            padding: 6px 10px;
          }
          .topbar img {
            width: 26px;
            height: 26px;
          }
          .mobile-menu div {
            font-size: 0.9rem;
          }
          .user-id-text {
            display: none;
          }
          .text-orange {
            color: orange !important;
          }
        }

        /* Very small phones */
        @media (max-width: 400px) {
          .topbar img {
            width: 24px;
            height: 24px;
          }
          .mobile-menu div {
            font-size: 0.85rem;
            padding: 8px 10px;
          }
        }
      `}</style>
    </div>
  );
};

export default Topbar;
