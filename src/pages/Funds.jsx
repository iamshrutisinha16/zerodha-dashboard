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
      className="p-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* --- Header --- */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="fw-semibold mb-1">Funds</h5>
          <div className="text-muted small">
            Instant, zero-cost fund transfers with{" "}
            <SiRazorpay size={16} color="#6c63ff" /> UPI
          </div>
        </div>
        <div>
          <Button variant="outline-primary" size="sm" className="me-2">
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
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-semibold mb-0">Equity</h6>
            <div>
              <Button variant="link" size="sm" className="text-primary">
                Console
              </Button>
              <Button variant="link" size="sm" className="text-primary">
                View statement
              </Button>
              <Button variant="link" size="sm" className="text-primary">
                Help <FiHelpCircle size={14} />
              </Button>
            </div>
          </div>

          <Row className="g-3">
            <Col md={4}>
              <div className="fund-label">Available margin</div>
              <div className="fund-value">₹{fundData.equity.availableMargin.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Used margin</div>
              <div className="fund-value">₹{fundData.equity.usedMargin.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Available cash</div>
              <div className="fund-value">₹{fundData.equity.availableCash.toFixed(2)}</div>
            </Col>

            <Col md={4}>
              <div className="fund-label">Opening balance</div>
              <div className="fund-value">₹{fundData.equity.openingBalance.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Payin</div>
              <div className="fund-value">₹{fundData.equity.payin.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Payout</div>
              <div className="fund-value">₹{fundData.equity.payout.toFixed(2)}</div>
            </Col>

            <Col md={4}>
              <div className="fund-label">SPAN</div>
              <div className="fund-value">₹{fundData.equity.span.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Delivery margin</div>
              <div className="fund-value">₹{fundData.equity.deliveryMargin.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Exposure</div>
              <div className="fund-value">₹{fundData.equity.exposure.toFixed(2)}</div>
            </Col>

            <Col md={4}>
              <div className="fund-label">Options premium</div>
              <div className="fund-value">₹{fundData.equity.optionsPremium.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Collateral (Liquid funds)</div>
              <div className="fund-value">₹{fundData.equity.collateralLiquid.toFixed(2)}</div>
            </Col>
            <Col md={4}>
              <div className="fund-label">Collateral (Equity)</div>
              <div className="fund-value">₹{fundData.equity.collateralEquity.toFixed(2)}</div>
            </Col>

            <Col md={4}>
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
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-semibold mb-0">Commodity</h6>
            <div>
              <Button variant="link" size="sm" className="text-primary">
                Console
              </Button>
              <Button variant="link" size="sm" className="text-primary">
                View statement
              </Button>
              <Button variant="link" size="sm" className="text-primary">
                Help <FiHelpCircle size={14} />
              </Button>
            </div>
          </div>

          <Row className="g-3">
            {Object.entries(fundData.commodity).map(([key, value]) => (
              <Col md={4} key={key}>
                <div className="fund-label">{key.replace(/([A-Z])/g, " $1")}</div>
                <div className="fund-value">₹{value.toFixed(2)}</div>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default Funds;
