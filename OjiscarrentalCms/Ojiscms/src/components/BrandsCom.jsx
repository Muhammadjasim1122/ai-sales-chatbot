import React, { useState, useEffect } from "react";
import { Card, Form, Button, ListGroup, Modal, Image } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import API_BASE_URL from "../config";
import axios from "axios";

function BrandsyCom() {
    const [formData, setFormData] = useState({
        title: "",
        image: null,
      });
  // State for brands
  const [brands, setBrands] = useState([]);

  const fetchBrands = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/brands/getbrands`
      );
      setBrands(response.data.data);
    } catch (error) {
      console.error("❌ Error fetching brands:", error);
    }
  };
  useEffect(() => {
    fetchBrands();
  }, []);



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

    if (!file) return;

    // Check if the selected file is an image
    if (!file.type.startsWith("image/")) {
      alert("❌ Only image files are allowed!");
      e.target.value = ""; // Reset file input
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setFormData({
        ...formData,
        image: event.target.result, // Store base64 image preview
      });
    };
    reader.readAsDataURL(file);
  };

  // Handle form submission (add or update brand)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let url = `${API_BASE_URL}/api/brands/addbrand`; // Default URL for adding
      let method = "post"; // Default method for adding

      if (isEditing && formData._id) {
        // If editing, send a PUT request to update the brand
        url = `${API_BASE_URL}/api/brands/updatebrand/${formData._id}`; // Adjust endpoint
        method = "post"; // Change to PUT
        formData.id = formData._id;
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
        // Update the existing brand in the state
        const updatedCategories = [...brands];
        updatedCategories[editIndex] = response.data.data; // Updated brand from API
        setBrands(updatedCategories);
        setIsEditing(false);
        setEditIndex(null);
      } else {
        // Add new brand to the state
        setBrands([...brands, response.data.data]);
      }

      alert(response.data.message || "Brand saved successfully!");

      // Reset form
      setFormData({
        title: "",
        description: "",
        image: null,
        link: "",
      });
    } catch (error) {
      console.error(
        "❌ Error submitting brand:",
        error.response?.data || error.message
      );
      alert("Failed to save brand!");
    }
  };

  // Handle edit button click
  const handleEdit = (index) => {
    setFormData(brands[index]);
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
  //   const updatedCategories = brands.filter((_, i) => i !== deleteIndex);
  //   setBrands(updatedCategories);
  //   setShowDeleteModal(false);
  // };
  const confirmDelete = async () => {
    if (deleteIndex === null) return;
  
    const brandToDelete = brands[deleteIndex];
    if (!brandToDelete._id) {
      alert("Error: Invalid Brand ID!");
      return;
    }
  
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/brands/deletebrand`,
        { id: brandToDelete._id } // send ID in body
      );
  
      if (response.data.success) {
        const updatedCategories = brands.filter(
          (_, index) => index !== deleteIndex
        );
        setBrands(updatedCategories);
        alert("Brand deleted successfully!");
      } else {
        alert(response.data.message || "Failed to delete brand!");
      }
    } catch (error) {
      console.error(
        "❌ Error deleting brand:",
        error.response?.data || error.message
      );
      alert("Failed to delete brand!");
    }
  
    setShowDeleteModal(false);
    setDeleteIndex(null);
  };
  

  return (
    <div className="p-4">
      <Card className="shadow-sm mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">Brands</h2>
        </Card.Body>
      </Card>
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Add Brands</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Brand Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter Brand Name"
                required
                maxLength="20"
              />
            </Form.Group>
            {/* <Form.Group className="mb-3">
              <Form.Label>Brand Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                placeholder="e.g., Get up to 50% off on selected items"
              />
            </Form.Group> */}
            <Form.Group className="mb-3">
              <Form.Label>Brands Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                required={!isEditing}
              />
              <Form.Text className="text-muted d-block mt-1">
                Recommended size: <strong>257px × 170px</strong>
              </Form.Text>
              {formData.image && (
                <Image
                  src={formData.image}
                  alt="Brand Preview"
                  className="mt-2 img-fluid rounded"
                  style={{ maxHeight: "150px" }}
                />
              )}
            </Form.Group>
            {/* <Form.Group className="mb-3">
              <Form.Label>Brand Link</Form.Label>
              <Form.Control
                type="text"
                name="link"
                value={formData.link}
                onChange={handleChange}
                placeholder="e.g., https://example.com/summer-sale"
              />
            </Form.Group> */}
            <Button type="submit" className="mybgcolor">
              {isEditing ? "Update Brand" : "Add Brand"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* List of Categories */}
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Brands</Card.Title>
          {brands.length === 0 ? (
            <p className="text-muted">No Brands added yet.</p>
          ) : (
            <ListGroup>
              {brands.map((brand, index) => (
                <ListGroup.Item
                  key={index}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div>
                    <h6 className="fw-bold">{brand.title}</h6>
                    {/* <p className="mb-1">{brand.description}</p> */}

                    {brand.image && (
                      <Image
                        src={brand.image}
                        alt="Brand"
                        className="img-fluid rounded mt-2"
                        style={{ maxHeight: "100px" }}
                      />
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
        <Modal.Body>Are you sure you want to delete this Brand?</Modal.Body>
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

export default BrandsyCom;
