import React from "react";
import { Card, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { FiHelpCircle } from "react-icons/fi";
import { BiUpArrowCircle, BiDownArrowCircle } from "react-icons/bi";
import { SiRazorpay } from "react-icons/si";

const fundData = {
  equity: {
    availableMargin: 0.0,
    usedMargin: 0.0,
    availableCash: 0.0,
    openingBalance: 0.0,
    payin: 0.0,
    payout: 0.0,
    span: 0.0,
    deliveryMargin: 0.0,
    exposure: 0.0,
    optionsPremium: 0.0,
    collateralLiquid: 0.0,
    collateralEquity: 0.0,
  },
  commodity: {
    availableMargin: 0.0,
    usedMargin: 0.0,
    availableCash: 0.0,
    openingBalance: 0.0,
    payin: 0.0,
    payout: 0.0,
    span: 0.0,
    deliveryMargin: 0.0,
    exposure: 0.0,
    optionsPremium: 0.0,
  },
};

const Funds = () => {
  const totalCollateral =
    fundData.equity.collateralEquity + fundData.equity.collateralLiquid;

  return (
    <motion.div
      className="funds-page p-4"
      style={{
        marginLeft: "280px",
        marginTop: "5px",
        backgroundColor: "#fff",
        minHeight: "100vh",
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* --- Header --- */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h5 className="fw-semibold mb-1">Funds</h5>
          <div className="text-muted small">
            Instant, zero-cost fund transfers with{" "}
            <SiRazorpay size={16} color="#6c63ff" /> UPI
          </div>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button variant="outline-primary" size="sm">
            <BiUpArrowCircle className="me-1" size={16} />
            Add funds
          </Button>
          <Button variant="outline-secondary" size="sm">
            <BiDownArrowCircle className="me-1" size={16} />
            Withdraw
          </Button>
        </div>
      </div>

      {/* --- Equity Section --- */}
      <Card className="shadow-sm mb-4 border-0">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h6 className="fw-semibold mb-0">Equity</h6>
            <div className="d-flex flex-wrap gap-2">
              <Button variant="link" size="sm" className="text-primary p-0">
                Console
              </Button>
              <Button variant="link" size="sm" className="text-primary p-0">
                View statement
              </Button>
              <Button variant="link" size="sm" className="text-primary p-0">
                Help <FiHelpCircle size={14} />
              </Button>
            </div>
          </div>

          <Row className="g-3">
            {Object.entries(fundData.equity).map(([key, value]) => (
              <Col md={4} sm={6} xs={12} key={key}>
                <div className="fund-label">
                  {key.replace(/([A-Z])/g, " $1")}
                </div>
                <div className="fund-value">₹{value.toFixed(2)}</div>
              </Col>
            ))}
            <Col md={4} sm={6} xs={12}>
              <div className="fund-label fw-semibold">Total collateral</div>
              <div className="fund-value fw-bold text-success">
                ₹{totalCollateral.toFixed(2)}
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* --- Commodity Section --- */}
      <Card className="shadow-sm border-0">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h6 className="fw-semibold mb-0">Commodity</h6>
            <div className="d-flex flex-wrap gap-2">
              <Button variant="link" size="sm" className="text-primary p-0">
                Console
              </Button>
              <Button variant="link" size="sm" className="text-primary p-0">
                View statement
              </Button>
              <Button variant="link" size="sm" className="text-primary p-0">
                Help <FiHelpCircle size={14} />
              </Button>
            </div>
          </div>

          <Row className="g-3">
            {Object.entries(fundData.commodity).map(([key, value]) => (
              <Col md={4} sm={6} xs={12} key={key}>
                <div className="fund-label">
                  {key.replace(/([A-Z])/g, " $1")}
                </div>
                <div className="fund-value">₹{value.toFixed(2)}</div>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>

      {/* ✅ Responsive CSS */}
      <style>{`
        @media (max-width: 992px) {
          .funds-page {
            margin-left: 220px !important;
            padding: 20px !important;
          }
        }

        @media (max-width: 768px) {
          .funds-page {
            margin-left: 0 !important;
            margin-top: 60px !important;
            padding: 16px !important;
          }

          .funds-page h5 {
            font-size: 1rem !important;
            text-align: center !important;
            margin-bottom: 10px !important;
          }

          .funds-page .d-flex {
            flex-direction: column !important;
            align-items: flex-start !important;
          }

          .funds-page .fund-label {
            font-size: 0.85rem !important;
            color: #666 !important;
          }

          .funds-page .fund-value {
            font-size: 0.9rem !important;
            font-weight: 600;
          }

          .funds-page .btn {
            width: 100% !important;
            text-align: center !important;
          }

          .funds-page .card {
            margin-bottom: 16px !important;
          }
        }

        @media (max-width: 480px) {
          .funds-page {
            padding: 10px !important;
          }
          .funds-page .fund-label {
            font-size: 0.8rem !important;
          }
          .funds-page .fund-value {
            font-size: 0.85rem !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Funds;
