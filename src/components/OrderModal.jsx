import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const OrderModal = ({ show, onHide, stock, mode }) => {
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(stock ? stock.price : 0);

  React.useEffect(() => {
    if (stock) setPrice(stock.price);
  }, [stock]);

  const placeOrder = () => {
    alert(`${mode.toUpperCase()} order placed: ${stock.symbol} qty ${qty} @ ${price}`);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{mode === "buy" ? "Buy" : "Sell"} {stock?.symbol}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Quantity</Form.Label>
            <Form.Control type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Price</Form.Label>
            <Form.Control type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
          </Form.Group>

          <div className="d-flex gap-2 mt-3">
            <Button variant="secondary" onClick={onHide}>Cancel</Button>
            <Button variant={mode === "buy" ? "success" : "danger"} onClick={placeOrder}>
              {mode === "buy" ? "Buy" : "Sell"}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default OrderModal;
