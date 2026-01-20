import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Form,
  Button,
} from "react-bootstrap";
import { FaArrowLeft, FaEdit, FaSave } from "react-icons/fa";
import SideNav from "./Nav";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "react-quill/dist/quill.core.css";
import API_BASE_URL from "../config";
import DOMPurify from "dompurify";

function EditBlog() {
  // Navigation and URL params
  const navigate = useNavigate();
  const { id } = useParams();

  // State for edit mode
  const [editMode, setEditMode] = useState(true);

  // State for blog metadata
  const [blogMeta, setBlogMeta] = useState({
    title: "",
    publishedDate: new Date().toISOString().split("T")[0],
    author: "",
    bannerImage: "",
    tags: [],
  });

  const [tagInput, setTagInput] = useState("");

  const addTag = () => {
    const newTag = tagInput.trim();
    if (newTag && !blogMeta.tags.includes(newTag)) {
      setBlogMeta((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag],
      }));
    }
    setTagInput("");
  };

  const removeTag = (tagToRemove) => {
    setBlogMeta((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  // State for rich text content using React Quill
  const [quillContent, setQuillContent] = useState("");

  // State for banner image preview
  const [bannerPreview, setBannerPreview] = useState("");

  // State for loading
  const [loading, setLoading] = useState(true);

  // Fetch blog data on mount
  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/article/${id}`);
        const data = await response.json();

        if (data.success && data.data) {
          const formattedDate = data.data.publishedDate
            ? new Date(data.data.publishedDate).toISOString().split("T")[0]
            : new Date().toISOString().split("T")[0];
          setBlogMeta({
            title: data.data.title || "",
            publishedDate: formattedDate,
            author: data.data.author || "",
            bannerImage: data.data.bannerImage || "",
            tags: data.data.tags || [],
          });
          setQuillContent(data.data.content || "");
          setBannerPreview(data.data.bannerImage || "");
        } else {
          alert("Error fetching article: " + (data.message || "Not found"));
          navigate("/blogs");
        }
      } catch (error) {
        console.error("Error fetching article:", error);
        alert("Failed to fetch article. Please try again.");
        navigate("/blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, [id, navigate]);

  // Function to handle title change
  const handleTitleChange = (e) => {
    setBlogMeta({
      ...blogMeta,
      title: e.target.value,
    });
  };

  // Function to handle date change
  const handleDateChange = (e) => {
    setBlogMeta({
      ...blogMeta,
      publishedDate: e.target.value,
    });
  };

  // Function to handle author change
  const handleAuthorChange = (e) => {
    setBlogMeta({
      ...blogMeta,
      author: e.target.value,
    });
  };

  // Function to handle banner image upload
  const handleBannerImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Check if the file is an image
    if (!file.type.startsWith("image/")) {
      alert("❌ Only image files are allowed!");
      e.target.value = ""; // Reset input field
      return;
    }

    // Convert to base64 for preview and storage
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setBlogMeta({
        ...blogMeta,
        bannerImage: base64String,
      });
      setBannerPreview(base64String);
    };
    reader.readAsDataURL(file);
  };

  // Function to toggle edit mode
  const toggleEditMode = () => {
    setEditMode(!editMode);
  };

  // Function to update blog data
  const updateBlogData = async () => {
    // Validate required fields
    if (!blogMeta.title) {
      alert("Please enter a blog title");
      return;
    }

    if (!blogMeta.author) {
      alert("Please enter an author name");
      return;
    }

    if (
      !blogMeta.publishedDate ||
      isNaN(new Date(blogMeta.publishedDate).getTime())
    ) {
      alert("Please select a valid published date");
      return;
    }

    if (!quillContent.trim()) {
      alert("Please add some content to your blog");
      return;
    }

    // Prepare the complete blog data to be updated
    const fullBlogData = {
      id,
      ...blogMeta,
      content: quillContent, // Save the full HTML content from Quill
    };

    try {
      // Send the updated blog data to the API
      const response = await fetch(`${API_BASE_URL}/api/article/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fullBlogData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Blog post updated successfully!");
        navigate("/blogs");
      } else {
        alert("Error updating blog post: " + (data.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error updating blog post:", error);
      alert("Failed to update blog post. Please try again.");
    }
  };

  // Quill editor modules configuration
  const modules = {
    toolbar: [
      [{ font: [] }],
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ size: ["small", false, "large", "huge"] }],
      ["bold", "italic", "underline", "strike", "blockquote"],
      [{ color: [] }, { background: [] }],
      [{ script: "sub" }, { script: "super" }],
      [
        { list: "ordered" },
        { list: "bullet" },
        { indent: "-1" },
        { indent: "+1" },
      ],
      [{ direction: "rtl" }],
      [{ align: [] }],
      ["link", "image", "video"],
      ["clean"],
      ["code-block"],
    ],
    clipboard: {
      matchVisual: false,
    },
  };

  // Quill editor formats configuration
  const formats = [
    "font",
    "size",
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "list",
    "bullet",
    "indent",
    "link",
    "image",
    "video",
    "color",
    "background",
    "script",
    "code-block",
    "align",
    "direction",
  ];

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="d-flex">
      <SideNav />
      <div className="blog-page w-100">
        {/* Admin Controls */}
        <div className="admin-controls bg-dark text-white py-3">
          <Container>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <div className="d-flex align-items-center mb-4">
                  <Link to="/blogs">
                    <Button variant="light" className="me-3">
                      <FaArrowLeft />
                    </Button>
                  </Link>
                  <h2 className="fw-bold mb-0">Edit Blog Post</h2>
                </div>
              </div>
              <div>
                {editMode ? (
                  <Button variant="success" onClick={updateBlogData}>
                    <FaSave className="me-2" /> Save Changes
                  </Button>
                ) : (
                  <Button variant="primary" onClick={toggleEditMode}>
                    <FaEdit className="me-2" /> Edit Blog Post
                  </Button>
                )}
              </div>
            </div>
          </Container>
        </div>

        {/* Banner Image with Title Overlay */}
        <div className="banner-container position-relative">
          {editMode ? (
            <div className="banner-edit bg-light p-4">
              <Form.Group className="mb-3">
                <Form.Label>Banner Image</Form.Label>
                <div className="d-flex flex-column">
                  <div className="input-group mb-2">
                    <input
                      type="file"
                      className="form-control"
                      id="bannerImageUpload"
                      accept="image/*"
                      onChange={handleBannerImageUpload}
                    />
                  </div>
                  {/* {bannerPreview && (
                    <div className="mt-2">
                      <img
                        src={bannerPreview}
                        alt="Banner preview"
                        className="img-fluid rounded"
                        style={{ maxHeight: "200px" }}
                      />
                    </div>
                  )} */}
                </div>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Blog Title</Form.Label>
                <Form.Control
                  type="text"
                  value={blogMeta.title}
                  onChange={handleTitleChange}
                  placeholder="Enter blog title"
                />
              </Form.Group>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Published Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={blogMeta.publishedDate}
                      onChange={handleDateChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Author</Form.Label>
                    <Form.Control
                      type="text"
                      value={blogMeta.author}
                      onChange={handleAuthorChange}
                      placeholder="Enter author name"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Label>Blog Tags</Form.Label>
              <div className="d-flex">
                <Form.Control
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="Type tag and press Enter"
                />
                <Button variant="secondary" onClick={addTag} className="ms-2">
                  Add
                </Button>
              </div>

              <div className="mt-2">
                {blogMeta.tags?.map((tag, idx) => (
                  <Badge
                    key={idx}
                    pill
                    bg="primary"
                    className="me-2 mb-2"
                    style={{ cursor: "pointer" }}
                    onClick={() => removeTag(tag)}
                  >
                    {tag} ×
                  </Badge>
                ))}
              </div>
            </div>
          ) : (
            <>
              <img
                src={blogMeta.bannerImage || "/api/placeholder/1200/400"}
                alt={blogMeta.title}
                className="banner-image w-100"
              />
              <div className="banner-overlay position-absolute w-100 h-100 top-0 start-0 d-flex align-items-center">
                <Container>
                  <h1 className="banner-title text-white display-4 fw-bold">
                    {blogMeta.title}
                  </h1>
                  <div className="blog-meta d-flex align-items-center mt-3">
                    <Badge bg="primary" className="me-2">
                      {new Date(blogMeta.publishedDate).toLocaleDateString()}
                    </Badge>
                    <span className="text-white ms-2">
                      By {blogMeta.author || "Anonymous"}
                    </span>
                  </div>
                </Container>
              </div>
            </>
          )}
        </div>

        <Container className="py-5">
          <Row className="justify-content-center">
            <Col lg={10} xl={8}>
              {/* Blog Content */}
              <div className="blog-content">
                {editMode ? (
                  <div className="editor-container mb-4">
                    <h4 className="mb-3">Blog Content</h4>
                    <ReactQuill
                      theme="snow"
                      value={quillContent}
                      onChange={setQuillContent}
                      modules={modules}
                      formats={formats}
                      style={{
                        height: "500px",
                        marginBottom: "60px",
                      }}
                      placeholder="Edit your blog content here. Add headings, paragraphs, lists, images, and more..."
                    />
                  </div>
                ) : (
                  <div className="blog-display mt-4">
                    {/* Render sanitized HTML content from Quill */}
                    <div
                      className="ql-editor"
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(quillContent),
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Preview and Publishing Controls */}
              {editMode && (
                <div className="publishing-controls mt-5 pt-4 border-top">
                  <div className="d-flex justify-content-between align-items-center">
                    {/* <Button
                      variant="outline-secondary"
                      onClick={toggleEditMode}
                    >
                      Preview
                    </Button> */}
                    <Button variant="success" onClick={updateBlogData}>
                      <FaSave className="me-2" /> Save Changes
                    </Button>
                  </div>
                </div>
              )}
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default EditBlog;
