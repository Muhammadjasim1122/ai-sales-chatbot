import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Container,
  Row,
  Col,
  Badge,
  Form,
  Button,
  Card,
} from "react-bootstrap";
import { Link, useParams, useNavigate } from "react-router-dom";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import API_BASE_URL from "../config";

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [comment, setComment] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
  });

  const [blogs, setBlogs] = useState([]);
  const [currentBlog, setCurrentBlog] = useState(null);
  const [prevBlog, setPrevBlog] = useState(null);
  const [nextBlog, setNextBlog] = useState(null);
  const [saveInfo, setSaveInfo] = useState(false);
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
    if (blogs.length > 0) {
      const index = blogs.findIndex((b) => b.slug === slug);
      if (index !== -1) {
        setCurrentBlog(blogs[index]);
        setPrevBlog(index > 0 ? blogs[index - 1] : null);
        setNextBlog(index < blogs.length - 1 ? blogs[index + 1] : null);
      } else {
        setCurrentBlog(null);
        setPrevBlog(null);
        setNextBlog(null);
      }
    }
  }, [slug, blogs]);

  const allCategories = Array.from(
    new Set(blogs.flatMap((blog) => blog.tags || []))
  ).sort();

  const recentPosts = blogs
    .filter((b) => b.slug !== slug)
    .slice(-3)
    .reverse();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/blog?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleTagClick = (tag) => {
    navigate(`/blog?tag=${encodeURIComponent(tag)}`);
  };

  const handleCategoryClick = (category) => {
    navigate(`/blog?category=${encodeURIComponent(category)}`);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    alert("Comment submitted successfully!");
    setComment({ name: "", email: "", website: "", message: "" });
  };

  const handleCommentChange = (field, value) => {
    setComment((prev) => ({ ...prev, [field]: value }));
  };

  if (loading) return <div>Loading...</div>;
  if (!currentBlog) return <div>Blog not found.</div>;

  return (
    <>
      <NavBar />

      <Container className="py-5">
        <Row>
          {/* Main Content */}
          <Col lg={8}>
            {/* Tags */}
            <div className="mb-2">
              <small className="text-muted me-2">Tagged</small>
              {currentBlog.tags?.map((tag, index) => (
                <React.Fragment key={index}>
                  <Link
                    to={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="text-decoration-none"
                    style={{ color: "#e74c3c" }}
                    onClick={() => handleTagClick(tag)}
                  >
                    {tag}
                  </Link>
                  {index < currentBlog.tags.length - 1 && (
                    <span className="text-muted">, </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Title */}
            <h1
              className="fw-bold mb-3"
              style={{ color: "#2c3e50", fontSize: "2.2rem" }}
            >
              {currentBlog.title}
            </h1>

            {/* Date and Author */}
            <p className="text-muted mb-4">
              {new Date(currentBlog.createdAt).toLocaleDateString()} , by{" "}
              {currentBlog.author || "Unknown"}
            </p>

            {/* Featured Image */}
            <div className="mb-4">
              <img
                src={currentBlog.bannerImage}
                alt={currentBlog.title}
                className="w-100 rounded blogImg"
              />
            </div>

            {/* Blog Content */}
            <div
              className="blog-content mb-5"
              dangerouslySetInnerHTML={{ __html: currentBlog.content }}
              style={{
                lineHeight: "1.8",
                fontSize: "1.1rem",
                color: "#444",
              }}
            />

            {/* <div id="ready-to-hit" className="mt-4 mb-5">
              <h3>Ready to Hit the Dubai

 Road Trip with Alraee Aldahabi?</h3>
              <p>
                So go ahead, fill up the tank, pack those snacks, and let the
                road take you to new adventures. Enjoy the hidden places in
                Dubai

 by car!
              </p>
            </div> */}

            {/* Navigation */}
            <div className="d-flex justify-content-between align-items-center py-4 border-top border-bottom my-5">
              <div>
                {prevBlog && (
                  <>
                    <small className="text-muted">Previous:</small>
                    <br />
                    <Link
                      to={`/blog/${prevBlog.slug}`}
                      className="text-decoration-none"
                      style={{ color: "black" }}
                    >
                      {prevBlog.title}
                    </Link>
                  </>
                )}
              </div>
              <div className="text-end">
                {nextBlog && (
                  <>
                    <small className="text-muted">Next:</small>
                    <br />
                    <Link
                      to={`/blog/${nextBlog.slug}`}
                      className="text-decoration-none"
                      style={{ color: "black" }}
                    >
                      {nextBlog.title}
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Comments Section */}
            <div className="mt-5">
              <Card className="border">
                <Card.Header className="bg-white text-center">
                  <h5 className="mb-0" style={{ color: "#2c3e50" }}>
                    Leave a Reply
                  </h5>
                </Card.Header>
                <Card.Body>
                  <p className="text-muted mb-4">
                    Your email address will not be published. Required fields
                    are marked *
                  </p>

                  <Form onSubmit={handleCommentSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Comment *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={6}
                        value={comment.message}
                        onChange={(e) =>
                          handleCommentChange("message", e.target.value)
                        }
                        required
                        style={{ resize: "vertical" }}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Name *</Form.Label>
                      <Form.Control
                        type="text"
                        value={comment.name}
                        onChange={(e) =>
                          handleCommentChange("name", e.target.value)
                        }
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email *</Form.Label>
                      <Form.Control
                        type="email"
                        value={comment.email}
                        onChange={(e) =>
                          handleCommentChange("email", e.target.value)
                        }
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Website</Form.Label>
                      <Form.Control
                        type="url"
                        value={comment.website}
                        onChange={(e) =>
                          handleCommentChange("website", e.target.value)
                        }
                      />
                    </Form.Group>

                    <Form.Check
                      type="checkbox"
                      id="save-info"
                      label="Save my name, email, and website in this browser for the next time I comment."
                      checked={saveInfo}
                      onChange={(e) => setSaveInfo(e.target.checked)}
                      className="mb-3"
                    />

                    <Button
                      type="submit"
                      style={{
                        backgroundColor: "#e74c3c",
                        borderColor: "#e74c3c",
                        padding: "10px 30px",
                      }}
                    >
                      POST COMMENT
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </div>
          </Col>

          {/* Sidebar */}
          <Col lg={4}>
            {/* Search */}
            <Card className="mb-4 border">
              <Card.Header
                className="text-center"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <h5 className="mb-0 fw-bold" style={{ color: "#2c3e50" }}>
                  SEARCH
                </h5>
              </Card.Header>
              <Card.Body>
                <Form onSubmit={handleSearch}>
                  <div className="d-flex">
                    <Form.Control
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="me-2"
                    />
                    <Button
                      type="submit"
                      style={{
                        backgroundColor: "#e74c3c",
                        borderColor: "#e74c3c",
                      }}
                    >
                      SEARCH
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>

            {/* Recent Posts */}
            <Card className="mb-4 border">
              <Card.Header
                className="text-center"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <h5 className="mb-0 fw-bold" style={{ color: "#2c3e50" }}>
                  RECENT POSTS
                </h5>
              </Card.Header>
              <Card.Body className="p-0">
                {recentPosts.map((post, index) => (
                  <div
                    key={post._id}
                    className={`p-3 ${index < recentPosts.length - 1 ? "border-bottom" : ""
                      }`}
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-decoration-none"
                      style={{ color: "black", fontSize: "0.9rem" }}
                    >
                      {post.title}
                    </Link>
                  </div>
                ))}
              </Card.Body>
            </Card>

            {/* Recent Comments */}
            <Card className="mb-4 border">
              <Card.Header
                className="text-center"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <h5 className="mb-0 fw-bold" style={{ color: "#2c3e50" }}>
                  RECENT COMMENTS
                </h5>
              </Card.Header>
              <Card.Body className="text-center py-4">
                <p className="text-muted mb-0">No comments to show.</p>
              </Card.Body>
            </Card>

            {/* Categories */}
            <Card className="border">
              <Card.Header
                className="text-center"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <h5 className="mb-0 fw-bold" style={{ color: "#2c3e50" }}>
                  CATEGORIES
                </h5>
              </Card.Header>
              <Card.Body
                className="p-0"
                style={{ maxHeight: "400px", overflowY: "auto" }}
              >
                {allCategories.map((category, index) => (
                  <div
                    key={index}
                    className={`p-3 ${index < allCategories.length - 1 ? "border-bottom" : ""
                      }`}
                  >
                    <Link
                      to={`/blog?category=${encodeURIComponent(category)}`}
                      className="text-decoration-none"
                      style={{ color: "black", fontSize: "0.9rem" }}
                      onClick={() => handleCategoryClick(category)}
                    >
                      {category}
                    </Link>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Footer />

      <style>{`
        .custom-hover-#BF282A:hover {
          background-color: #BF282A !important;
          font-weight: bold;
          margin-top: 2rem;
          margin-bottom: 1rem;
          scroll-margin-top: 100px;
        }
        .blog-content h3 {
          color: #2c3e50;
          font-weight: bold;
          margin-top: 2rem;
          margin-bottom: 1rem;
          scroll-margin-top: 100px;
        }
        .blogImg {
          height: 400px;
          object-fit: cover;
        }

        @media (max-width: 420px) {
          .blogImg {
            height: 250px;
            object-fit: cover;
          }
        }

        @media (min-width: 1200px) {
          .blogImg {
            height: 500px;
            object-fit: cover;
          }
        }

        @media (min-width: 1500px) {
          .blogImg {
            height: 550px;
            object-fit: cover;
          }
        }

        .blog-content h3:first-child {
          margin-top: 1rem;
        }

        .blog-content p {
          margin-bottom: 1.5rem;
          text-align: justify;
        }

        .blog-content strong {
          color: #e74c3c;
        }

        .card {
          border-radius: 8px;
        }

        .card-header {
          border-bottom: 1px solid #dee2e6;
          font-weight: 600;
        }

        a:hover {
          opacity: 0.8;
        }

        .btn:hover {
          transform: translateY(-1px);
        }
      `}</style>
    </>
  );
};

export default BlogDetail;
