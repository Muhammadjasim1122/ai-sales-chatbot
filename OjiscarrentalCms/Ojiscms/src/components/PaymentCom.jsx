import React, { useState } from "react";
import { Card, Form, Button, ListGroup, Modal } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

function PaymentCom() {
  // State for payment methods
  const [paymentMethods, setPaymentMethods] = useState([]);

  // State for the form inputs
  const [formData, setFormData] = useState({
    methodName: "",
    accountName: "",
    accountNumber: "",
    additionalInfo: "",
  });

  // State for edit mode
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // State for delete confirmation modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission (add or update payment method)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      // Update existing payment method
      const updatedMethods = [...paymentMethods];
      updatedMethods[editIndex] = formData;
      setPaymentMethods(updatedMethods);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      // Add new payment method
      setPaymentMethods([...paymentMethods, formData]);
    }
    // Reset form
    setFormData({
      methodName: "",
      accountName: "",
      accountNumber: "",
      additionalInfo: "",
    });
  };

  // Handle edit button click
  const handleEdit = (index) => {
    setFormData(paymentMethods[index]);
    setIsEditing(true);
    setEditIndex(index);
  };

  // Handle delete button click
  const handleDelete = (index) => {
    setDeleteIndex(index);
    setShowDeleteModal(true);
  };

  // Confirm deletion
  const confirmDelete = () => {
    const updatedMethods = paymentMethods.filter((_, i) => i !== deleteIndex);
    setPaymentMethods(updatedMethods);
    setShowDeleteModal(false);
  };

  return (
    <div className="p-4">
            <Card className="shadow-sm mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0"> Payment Method</h2>
          <Link to="/" className="text-decoration-none">
            {/* <Button
              variant="primary"
              className="d-flex align-items-center"
              style={{ backgroundColor: "#e78f13", border: "none" }}
            >
              <FaPlus className="me-2" /> Add Vehicle
            </Button> */}
          </Link>
        </Card.Body>
      </Card>
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Card.Title className="fw-bold mb-4 ">Add Payment Method</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              {/* <Form.Label>Payment Method Name</Form.Label> */}
              <Form.Control
                type="text"
                name="methodName"
                value={formData.methodName}
                onChange={handleChange}
                placeholder="e.g., PayPal, Bank Transfer"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Account Name</Form.Label>
              <Form.Control
                type="text"
                name="accountName"
                value={formData.accountName}
                onChange={handleChange}
                placeholder="e.g., John Doe"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Account Number</Form.Label>
              <Form.Control
                type="text"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                placeholder="e.g., 123456789"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Additional Information</Form.Label>
              <Form.Control
                as="textarea"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                rows={3}
                placeholder="e.g., Routing Number, IBAN"
              />
            </Form.Group>
            <Button type="submit" className="mybgcolor">
              {isEditing ? "Update Payment Method" : "Add Payment Method"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* List of Payment Methods */}
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Payment Methods</Card.Title>
          {paymentMethods.length === 0 ? (
            <p className="text-muted">No payment methods added yet.</p>
          ) : (
            <ListGroup>
              {paymentMethods.map((method, index) => (
                <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="fw-bold">{method.methodName}</h6>
                    <p className="mb-1">
                      <strong>Account Name:</strong> {method.accountName}
                    </p>
                    <p className="mb-1">
                      <strong>Account Number:</strong> {method.accountNumber}
                    </p>
                    {method.additionalInfo && (
                      <p className="mb-0">
                        <strong>Additional Info:</strong> {method.additionalInfo}
                      </p>
                    )}
                  </div>
                  <div>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEdit(index)}
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(index)}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this payment method?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default PaymentCom;