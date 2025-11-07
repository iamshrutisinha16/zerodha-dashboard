import React, { useState } from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { FiUser, FiLock, FiSave } from "react-icons/fi";

const Settings = () => {
  const [form, setForm] = useState({
    name: "Ravi Kumar",
    email: "ravi.k@example.com",
    phone: "+91 9876543210",
    password: "",
    twoFA: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div
      className="settings-container"
      style={{
        marginLeft: "280px",
        marginTop: "5px",
        padding: "1rem",
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h5 className="fw-semibold mb-4 text-center text-md-start">Account Settings</h5>

        <Row className="g-4">
          <Col md={6}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <h6 className="fw-semibold mb-3 d-flex align-items-center">
                  <FiUser className="me-2 text-muted" /> Profile Information
                </h6>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold text-muted">Full Name</Form.Label>
                    <Form.Control
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold text-muted">Email</Form.Label>
                    <Form.Control
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold text-muted">Phone</Form.Label>
                    <Form.Control
                      name="phone"
                      type="text"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </Form.Group>

                  <div className="text-end">
                    <Button type="submit" variant="primary" size="sm">
                      <FiSave className="me-1" />
                      Save changes
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <h6 className="fw-semibold mb-3 d-flex align-items-center">
                  <FiLock className="me-2 text-muted" /> Security Settings
                </h6>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold text-muted">Change Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter new password"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4 d-flex align-items-center">
                    <Form.Check
                      type="switch"
                      id="twoFA"
                      name="twoFA"
                      checked={form.twoFA}
                      onChange={handleChange}
                      label="Enable 2-factor authentication"
                    />
                  </Form.Group>

                  <div className="text-end">
                    <Button variant="primary" size="sm" type="submit">
                      <FiSave className="me-1" />
                      Update security
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </motion.div>

      <style>{`

        @media (max-width: 992px) {
          .settings-container {
            margin-left: 0 !important;
            padding: 1rem !important;
          }
        }

        @media (max-width: 576px) {
          .settings-container {
            padding: 0.75rem !important;
          }

          h5 {
            font-size: 1rem;
          }

          .card {
            margin-bottom: 1rem;
          }

          .form-label {
            font-size: 0.8rem;
          }

          .form-control {
            font-size: 0.85rem;
          }

          button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Settings;
