import React, { useState, useEffect } from "react";
import { Card, Form, Button, ListGroup, Modal, Image } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import API_BASE_URL from "../config";
import axios from "axios";

function BannerCom() {
  // State for banners
  const [banners, setBanners] = useState([]);

  const fetchBanner = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/banner/getbanners`);
      setBanners(response.data.data); // Store the latest contact in state
      console.log("✅ Latest Banners Data:", response.data);
    } catch (error) {
      console.error("❌ Error fetching banners:", error);
    }
  };
  useEffect(() => {
    // console.log("✅ contactInfo:", contactInfo);
    fetchBanner();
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
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Only image files are allowed!");
        e.target.value = "";
        return;
      }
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let data = {};
      let url = `${API_BASE_URL}/api/banner/addbanner`; 
      let method = "post"; 

      if (isEditing && formData._id) {
        url = `${API_BASE_URL}/api/banner/updatebanner`;
        method = "post";
        data = { ...formData };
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
        // Update the existing banner in the state
        const updatedBanners = [...banners];
        updatedBanners[editIndex] = response.data.data; // Updated banner from API
        setBanners(updatedBanners);
        setIsEditing(false);
        setEditIndex(null);
      } else {
        // Add new banner to the state
        setBanners([...banners, response.data.data]);
      }

      alert(response.data.message || "Banner saved successfully!");

      // Reset form
      setFormData({
        title: "",
        description: "",
        image: null,
        link: "",
      });
    } catch (error) {
      console.error(
        "❌ Error submitting banner:",
        error.response?.data || error.message
      );
      alert("Failed to save banner!");
    }
  };

  // Handle edit button click
  const handleEdit = (index) => {
    setFormData(banners[index]);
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
  //   const updatedBanners = banners.filter((_, i) => i !== deleteIndex);
  //   setBanners(updatedBanners);
  //   setShowDeleteModal(false);
  // };
  const confirmDelete = async () => {
    if (deleteIndex === null) return;

    const bannerToDelete = banners[deleteIndex];
    if (!bannerToDelete._id) {
      alert("Error: Invalid Banner ID!");
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/api/banner/deletebanner`, {
        id: bannerToDelete._id,
      });
    
      if (response.data.success) {
        const updatedBanners = banners.filter((_, index) => index !== deleteIndex);
        setBanners(updatedBanners);
        alert("Banner deleted successfully!");
      } else {
        alert(response.data.message || "Failed to delete banner!");
      }
    } catch (error) {
      console.error(
        "❌ Error deleting banner:",
        error.response?.data || error.message
      );
      alert("Failed to delete banner!");
    }

    // Close modal and reset delete index
    setShowDeleteModal(false);
    setDeleteIndex(null);
  };

  return (
    <div className="p-4">
      <Card className="shadow-sm mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">Banners</h2>
        </Card.Body>
      </Card>
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Add Banner</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Banner Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Summer Sale"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Banner Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                placeholder="e.g., Get up to 50% off on selected items"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Banner Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                required={!isEditing}
              />
              <Form.Text className="text-muted d-block mt-1">
                Recommended size: <strong>1080px × 312px</strong>
              </Form.Text>
              {formData.image && (
                <Image
                  src={formData.image}
                  alt="Banner Preview"
                  className="mt-2 img-fluid rounded border p-1 shadow-sm"
                  style={{ maxHeight: "150px" }}
                />
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Banner Link</Form.Label>
              <Form.Control
                type="text"
                name="link"
                value={formData.link}
                onChange={handleChange}
                placeholder="e.g., https://example.com/summer-sale"
              />
            </Form.Group>
            <Button type="submit" className="mybgcolor">
              {isEditing ? "Update Banner" : "Add Banner"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* List of Banners */}
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title className="fw-bold mb-4">Banners</Card.Title>
          {banners.length === 0 ? (
            <p className="text-muted">No banners added yet.</p>
          ) : (
            <ListGroup>
              {banners.map((banner, index) => (
                <ListGroup.Item
                  key={index}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div>
                    <h6 className="fw-bold">{banner.title}</h6>
                    <p className="mb-1">{banner.description}</p>
                    {banner.link && (
                      <p className="mb-1">
                        <strong>Link:</strong>{" "}
                        <a
                          href={banner.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {banner.link}
                        </a>
                      </p>
                    )}
                    {banner.image && (
                      <Image
                        src={banner.image}
                        alt="Banner"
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
        <Modal.Body>Are you sure you want to delete this banner?</Modal.Body>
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

export default BannerCom;
