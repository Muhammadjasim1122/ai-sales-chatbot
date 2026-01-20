import React, { useState, useEffect } from "react";
import { Card, Form, Button, ListGroup, Modal, Image } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import API_BASE_URL from "../config";
import axios from "axios";

function CategoryCom() {
  // State for categorys
  const [categorys, setCategories] = useState([]);

  const fetchCategorie = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/category/getcategories`
      );
      setCategories(response.data.data); // Store the latest contact in state
      //   console.log("✅ Latest Categories Data:", response.data);
    } catch (error) {
      console.error("❌ Error fetching categorys:", error);
    }
  };
  useEffect(() => {
    // console.log("✅ contactInfo:", contactInfo);
    fetchCategorie();
  }, []);

  // State for the form inputs
  const [formData, setFormData] = useState({
    _id: "",
    title: "",
    description: "",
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

  // Handle form submission (add or update category)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let url = `${API_BASE_URL}/api/category/addcategory`; // Default URL for adding
      let method = "post"; // Default method for adding

      if (isEditing && formData._id) {
        // If editing, send a PUT request to update the category
        url = `${API_BASE_URL}/api/category/updatecategory/${formData._id}`; // Adjust endpoint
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
        // Update the existing category in the state
        const updatedCategories = [...categorys];
        updatedCategories[editIndex] = response.data.data; // Updated category from API
        setCategories(updatedCategories);
        setIsEditing(false);
        setEditIndex(null);
      } else {
        // Add new category to the state
        setCategories([...categorys, response.data.data]);
      }

      alert(response.data.message || "Category saved successfully!");

      // Reset form
      setFormData({
        title: "",
        description: "",
        image: null,
        link: "",
      });
    } catch (error) {
      console.error(
        "❌ Error submitting category:",
        error.response?.data || error.message
      );
      alert("Failed to save category!");
    }
  };

  // Handle edit button click
  const handleEdit = (index) => {
    setFormData(categorys[index]);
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
  //   const updatedCategories = categorys.filter((_, i) => i !== deleteIndex);
  //   setCategories(updatedCategories);
  //   setShowDeleteModal(false);
  // };
  const confirmDelete = async () => {
    if (deleteIndex === null) return;

    const categoryToDelete = categorys[deleteIndex];
    if (!categoryToDelete._id) {
      alert("Error: Invalid Category ID!");
      return;
    }

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/category/deletecategory`,
        { id: categoryToDelete._id } // send ID in body
      );

      if (response.data.success) {
        const updatedCategories = categorys.filter(
          (_, index) => index !== deleteIndex
        );
        setCategories(updatedCategories);
        alert("Category deleted successfully!");
      } else {
        alert(response.data.message || "Failed to delete category!");
      }
    } catch (error) {
      console.error(
        "❌ Error deleting category:",
        error.response?.data || error.message
      );
      alert("Failed to delete category!");
    }

    setShowDeleteModal(false);
    setDeleteIndex(null);
  };


  return (
    <div className="p-4">
      <Card className="shadow-sm mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">Categories</h2>
        </Card.Body>
      </Card>
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Add Category</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Category Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Sedan"
                required
                maxLength="20"
              />
            </Form.Group>
            {/* <Form.Group className="mb-3">
              <Form.Label>Category Description</Form.Label>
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
              <Form.Label>Category Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              // required={!isEditing}
              />
              <Form.Text className="text-muted d-block mt-1">
                Recommended size: <strong>257px × 170px</strong>
              </Form.Text>
              {formData.image && (
                <Image
                  src={formData.image}
                  alt="Category Preview"
                  className="mt-2 img-fluid rounded"
                  style={{ maxHeight: "150px" }}
                />
              )}
            </Form.Group>
            {/* <Form.Group className="mb-3">
              <Form.Label>Category Link</Form.Label>
              <Form.Control
                type="text"
                name="link"
                value={formData.link}
                onChange={handleChange}
                placeholder="e.g., https://example.com/summer-sale"
              />
            </Form.Group> */}
            <Button type="submit" className="mybgcolor">
              {isEditing ? "Update Category" : "Add Category"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* List of Categories */}
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Categories</Card.Title>
          {categorys.length === 0 ? (
            <p className="text-muted">No categorys added yet.</p>
          ) : (
            <ListGroup>
              {categorys.map((category, index) => (
                <ListGroup.Item
                  key={index}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div>
                    <h6 className="fw-bold">{category.title}</h6>
                    {/* <p className="mb-1">{category.description}</p> */}

                    {category.image && (
                      <Image
                        src={category.image}
                        alt="Category"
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
        <Modal.Body>Are you sure you want to delete this category?</Modal.Body>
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

export default CategoryCom;
