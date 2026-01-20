import React, { useState, useEffect } from "react";
import { Card, Form, Button, ListGroup, Modal, Image } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import API_BASE_URL from "../config";
import axios from "axios";

function FaqsCom() {
  // State for faqs
  const [faqs, setFaqs] = useState([]);

  const fetchCategorie = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/faqs/getfaqs`);
      setFaqs(response.data.data); // Store the latest contact in state
      console.log("✅ Latest Faqs Data:", response.data);
    } catch (error) {
      console.error("❌ Error fetching faqs:", error);
    }
  };
  useEffect(() => {
    // console.log("✅ contactInfo:", contactInfo);
    fetchCategorie();
  }, []);

  // State for the form inputs
  const [formData, setFormData] = useState({
    _id:'',
    question: "",
    answer: "",
    image: null,
    link: "",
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

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({
          ...formData,
          image: event.target.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission (add or update faqs)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let url = `${API_BASE_URL}/api/faqs/addfaqs`; // Default URL for adding
      let method = "post"; // Default method for adding
      let data = {};

      if (isEditing && formData._id) {
        // Send a POST request with _id in the body instead of using a PUT request with params
        url = `${API_BASE_URL}/api/faqs/updatefaqs`;
        method = "post";
        data = { ...formData }; // Include _id
      }

      console.log("🔗 API Request URL:", url, "Method:", method);

      const response = await axios({
        method: method,
        url: url,
        data: formData,
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (isEditing) {
        // Update the existing faqs in the state
        const updatedFaqs = [...faqs];
        updatedFaqs[editIndex] = response.data.data; // Updated faqs from API
        setFaqs(updatedFaqs);
        setIsEditing(false);
        setEditIndex(null);
      } else {
        // Add new faqs to the state
        setFaqs([...faqs, response.data.data]);
      }

      alert(response.data.message || "Faq saved successfully!");

      // Reset form
      setFormData({
        question: "",
        answer: "",
        image: null,
        link: "",
      });
    } catch (error) {
      console.error(
        "❌ Error submitting faqs:",
        error.response?.data || error.message
      );
      alert("Failed to save faqs!");
    }
  };

  // Handle edit button click
  const handleEdit = (index) => {
    setFormData(faqs[index]);
    setIsEditing(true);
    setEditIndex(index);
  };

  // Handle delete button click
  const handleDelete = (index) => {
    setDeleteIndex(index);
    setShowDeleteModal(true);
  };

  // Confirm deletion
  // const confirmDelete = () => {
  //   const updatedFaqs = faqs.filter((_, i) => i !== deleteIndex);
  //   setFaqs(updatedFaqs);
  //   setShowDeleteModal(false);
  // };
  const confirmDelete = async () => {
    if (deleteIndex === null) return;
  
    const faqsToDelete = faqs[deleteIndex];
    if (!faqsToDelete._id) {
      alert("Error: Invalid Faq ID!");
      return;
    }
  
    try {
      const response = await axios.post(`${API_BASE_URL}/api/faqs/deletefaqs`, {
        id: faqsToDelete._id,
      });      
      if (response.data.success) {
        // Remove the deleted faqs from state
        const updatedFaqs = faqs.filter((_, index) => index !== deleteIndex);
        setFaqs(updatedFaqs);
        alert("Faq deleted successfully!");
      } else {
        alert(response.data.message || "Failed to delete faqs!");
      }
    } catch (error) {
      console.error("❌ Error deleting faqs:", error.response?.data || error.message);
      alert("Failed to delete faqs!");
    }
  
    // Close modal and reset delete index
    setShowDeleteModal(false);
    setDeleteIndex(null);
  };
  

  return (
    <div className="p-4">
      <Card className="shadow-sm mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">Faqs</h2>
        </Card.Body>
      </Card>
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Add Faq</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Question</Form.Label>
              <Form.Control
                type="text"
                name="question"
                value={formData.question}
                onChange={handleChange}
                placeholder="e.g How can I contact you?"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Answer</Form.Label>
              <Form.Control
                as="textarea"
                name="answer"
                value={formData.answer}
                onChange={handleChange}
                rows={3}
                placeholder="Answer..."
              />
            </Form.Group>
            {/* <Form.Group className="mb-3">
              <Form.Label>Faq Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                required={!isEditing}
              />
              {formData.image && (
                <Image
                  src={formData.image}
                  alt="Faq Preview"
                  className="mt-2 img-fluid rounded"
                  style={{ maxHeight: "150px" }}
                />
              )}
            </Form.Group> */}
            {/* <Form.Group className="mb-3">
              <Form.Label>Faq Link</Form.Label>
              <Form.Control
                type="text"
                name="link"
                value={formData.link}
                onChange={handleChange}
                placeholder="e.g., https://example.com/summer-sale"
              />
            </Form.Group> */}
            <Button type="submit" className="mybgcolor">
              {isEditing ? "Update Faq" : "Add Faq"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* List of Faqs */}
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Faqs</Card.Title>
          {faqs.length === 0 ? (
            <p className="text-muted">No faqs added yet.</p>
          ) : (
            <ListGroup>
              {faqs.map((faqs, index) => (
                <ListGroup.Item
                  key={index}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div>
                    <h6 className="fw-bold"> Question :{faqs.question}</h6>
                    <p className="fw-bold">Answer :{faqs.answer}</p>
                    {/* <p className="mb-1">{faqs.answer}</p> */}
                 
                    {/* {faqs.image && (
                      <Image
                        src={faqs.image}
                        alt="Faq"
                        className="img-fluid rounded mt-2"
                        style={{ maxHeight: "100px" }}
                      />
                    )} */}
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
        <Modal.Body>Are you sure you want to delete this faqs?</Modal.Body>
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

export default FaqsCom;
