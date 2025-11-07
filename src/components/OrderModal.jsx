import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const OrderModal = ({ show, onHide, stock, mode }) => {
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(stock ? stock.price : 0);

  useEffect(() => {
    if (stock) setPrice(stock.price);
  }, [stock]);

  const placeOrder = () => {
    alert(`${mode.toUpperCase()} order placed: ${stock.symbol} qty ${qty} @ ${price}`);
    onHide();
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      backdrop="static"
      size="md"
      contentClassName="order-modal-content"
    >
      <Modal.Header closeButton className="py-2">
        <Modal.Title className="fs-6">
          {mode === "buy" ? "Buy" : "Sell"} {stock?.symbol}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="pb-2">
        <Form>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-semibold">Quantity</Form.Label>
            <Form.Control
              type="number"
              value={qty}
              min={1}
              onChange={(e) => setQty(Number(e.target.value))}
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="small fw-semibold">Price</Form.Label>
            <Form.Control
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="shadow-sm"
            />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2 mt-3 flex-wrap">
            <Button variant="secondary" onClick={onHide} size="sm">
              Cancel
            </Button>
            <Button
              variant={mode === "buy" ? "success" : "danger"}
              onClick={placeOrder}
              size="sm"
            >
              {mode === "buy" ? "Buy" : "Sell"}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default OrderModal;
