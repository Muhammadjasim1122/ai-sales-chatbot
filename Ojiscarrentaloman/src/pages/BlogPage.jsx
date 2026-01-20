import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Badge, Pagination } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
// import blogData from "../data/blogData";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import API_BASE_URL from "../config";

const BlogCard = ({ blog, onTagClick }) => (
  <Col xs={12} sm={6} md={4} className="mb-4">
    <div className="card h-100 shadow-sm border-0">
      <Link to={`/blog/${blog.slug}`} className="text-decoration-none">
        <div className="position-relative">
          <img
            src={blog.bannerImage}
            className="card-img-top"
            alt={blog.title}
            style={{ height: "230px", objectFit: "cover" }}
          />

          <div className="position-absolute top-0 start-0 m-2">
            {blog.tags.map((tag, index) => (
              <Badge
                bg="danger"
                key={index}
                className="me-1"
                onClick={(e) => {
                  e.preventDefault();
                  onTagClick(tag);
                }}
                style={{ cursor: "pointer" }}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <div className="card-body">
          <p className="text-muted small mb-1">
            {new Date(blog.publishedDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <h6
            className="card-title text-dark fw-bold"
            style={{ minHeight: "20px" }}
          >
            {blog.title}
          </h6>
          <p className="card-text text-secondary small">
            {blog.content
              ? blog.content.replace(/<[^>]+>/g, "").substring(0, 200) + "..."
              : ""}
          </p>
        </div>
      </Link>
    </div>
  </Col>
);

const BlogPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchTerm, setSearchTerm] = useState(null);
  const blogsPerPage = 10;
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/article/get`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setBlogs(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch blogs", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchQuery = params.get("search");
    const category = params.get("category") || params.get("tag");

    setSearchTerm(searchQuery || "");
    setSelectedTag(category || null);
    setCurrentPage(1);
  }, [location.search]);

  let filteredBlogs = blogs;

  if (selectedTag) {
    filteredBlogs = filteredBlogs.filter((blog) =>
      blog.tags.includes(selectedTag)
    );
  }
  if (searchTerm && searchTerm.trim()) {
    const searchLower = searchTerm.toLowerCase();
    filteredBlogs = filteredBlogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(searchLower) ||
        blog.tags.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  }

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const currentBlogs = filteredBlogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  const handleTagClick = (tag) => {
    navigate(`/blog?category=${encodeURIComponent(tag)}`);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <NavBar />
      <Container className="py-5">
        <h3 className="text-center fw-bold mb-4">
          {/* Ojis Car Rental Dubai

Blog: Expert Tips, Market Trends & Travel
          Insights */}
          Ojis Car Rental Oman

Blog: Tips, Trends & Inspiration for Smart Travelers


        </h3>

        {/* {selectedTag && (
          <div className="text-center mb-3">
            <span className="fw-bold">Filtered by Category:</span>{" "}
            <Badge bg="info">{selectedTag}</Badge>
            <button
              onClick={() => navigate("/blog")}
              className="btn btn-sm btn-outline-secondary ms-2"
            >
              Clear Filter
            </button>
          </div>
        )} */}

        <Row>
          {currentBlogs.map((blog) => (
            <BlogCard blog={blog} key={blog._id} onTagClick={handleTagClick} />
          ))}
        </Row>

        <div className="d-flex justify-content-center mt-4">
          <Pagination>
            {[...Array(totalPages).keys()].map((num) => (
              <Pagination.Item
                key={num + 1}
                active={num + 1 === currentPage}
                onClick={() => handlePageChange(num + 1)}
              >
                {num + 1}
              </Pagination.Item>
            ))}
          </Pagination>
        </div>
      </Container>
      <Footer />
    </>
  );
};

export default BlogPage;
