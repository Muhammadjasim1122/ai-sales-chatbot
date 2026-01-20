import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaTrash, FaPlus ,FaEdit} from "react-icons/fa";
import axios from "axios";
import API_BASE_URL from "../config";
import { Link } from "react-router-dom";

const Termsconditoncomp = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("recent");
  const [categories, setCategories] = useState([]); // State to hold fetched categories
  const [loading, setLoading] = useState(true); // Optional: Loading state

  // Fetch categories when component mounts
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/article/get`);
        if (response.data.success) {
          setCategories(response.data.data); // Set fetched categories
        } else {
          console.error("Failed to fetch categories:", response.data.message);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false); // Done loading
      }
    };

    fetchCategories();
  }, []); // Empty dependency array means it runs once on mount

  // Filter logic
  const filteredCategories = [...categories].sort((a, b) => {
    if (filter === "recent") {
      return new Date(b.createdAt) - new Date(a.createdAt); // Sort by creation date
    } else if (filter === "popular") {
      // Assuming you might add a 'popularity' field later; for now, use a placeholder
      return (b.popularity || 0) - (a.popularity || 0);
    }
    return 0;
  });

  const handleBlogClick = (category) => {
    // Navigate to a dynamic route based on category title or ID
    console.log("Selected Category:", category);
    const slug = category.title.toLowerCase().replace(/\s+/g, "-"); // Create a slug from title
    navigate(`/blog/${slug}`);
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/article/delete`, {
        method: "POST", // Change method to POST
        headers: {
          "Content-Type": "application/json", // Ensure the content type is JSON
        },
        body: JSON.stringify({ id }), // Pass the id in the body as JSON
      });

      const data = await response.json();

      if (data.success) {
        // Assuming categories is the correct state variable
        setCategories((prevCategories) =>
          prevCategories.filter((v) => v._id !== id)
        );
        alert("Deleted Successfully");
      } else {
        console.error("Error deleting item:", data.message);
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };
  const handleEditClick = (event, id) => {
    event.stopPropagation(); // Prevent card click from triggering
    navigate(`/edit-blog/${id}`);
  };

  return (
    <Container className="text-end my-5 bg-light">
      {/* Header with Filters */}
      <div>
        <Card className="shadow-sm mb-4">
          <Card.Body className="d-flex justify-content-between align-items-center">
            <h2 className="fw-bold mb-0">Terms and Conditions </h2>
            <Link to="/addterms" className="text-decoration-none">
              <Button
                variant="primary"
                className="d-flex align-items-center"
                style={{ backgroundColor: "#e78f13", border: "none" }}
              >
                <FaPlus className="me-2" /> Add 
              </Button>
            </Link>
          </Card.Body>
        </Card>
      </div>

      {/* Loading State */}
      {loading ? (
        <p>Loading terms & conditions...</p>
      ) : (
        <Row className="g-4">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category, index) => (
              <Col key={category._id} md={12}>
                <Card
                  className="mb-3 shadow-sm border-0 text-dark cursor-pointer"
                  style={{ backgroundColor: "white" }}
                  // onClick={() => handleBlogClick(category)}
                >
                  <Card.Body className="d-flex justify-content-between align-items-center">
                    <div className="text-start">
                      <Card.Title className="fs-5 fw-bold">
                        {index + 1}. {category.title}
                      </Card.Title>
                      <Card.Text className="text-secondary">
                        {new Date(category.publishedDate).toLocaleDateString()}{" "}
                        | {/* Add popularity if available */}
                        Author : {category.author || "N/A"}
                      </Card.Text>
                    </div>
                    <div>
                    <FaTrash
                      className="text-danger me-3"
                      onClick={() => handleDelete(category._id)}
                    />
                    <FaEdit
                      className="text-primary"
                      style={{ cursor: "pointer" }}
                      onClick={(e) => handleEditClick(e, category._id)}
                      title="Edit blog"
                    />
                    </div>
                   
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <p>Not found.</p>
          )}
        </Row>
      )}
    </Container>
  );
};

export default Termsconditoncomp;
