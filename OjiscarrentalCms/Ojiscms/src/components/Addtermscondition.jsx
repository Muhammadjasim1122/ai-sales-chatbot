// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   Badge,
//   Form,
//   Button,
// } from "react-bootstrap";
// import {
//   FaArrowLeft,
//   FaEdit,
//   FaSave,
//   FaPlus,
//   FaTrash,
//   FaImage,
//   FaAlignLeft,
//   FaList,
//   FaHeading,
// } from "react-icons/fa";
// import SideNav from "./Nav";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import "react-quill/dist/quill.core.css";
// import API_BASE_URL from "../config";

// function Addtermscondition() {
//   // Navigation hook
//   const navigate = useNavigate();

//   // State for edit mode
//   const [editMode, setEditMode] = useState(true);

//   // State for blog metadata
//   const [blogMeta, setBlogMeta] = useState({
//     title: "",
//     publishedDate: new Date().toISOString().split("T")[0],
//     author: "",
//     bannerImage: "",
//     tags: [],
//   });

//   const [tagInput, setTagInput] = useState("");

//   const addTag = () => {
//     const newTag = tagInput.trim();
//     if (newTag && !blogMeta.tags.includes(newTag)) {
//       setBlogMeta((prev) => ({
//         ...prev,
//         tags: [...prev.tags, newTag],
//       }));
//     }
//     setTagInput("");
//   };

//   const removeTag = (tagToRemove) => {
//     setBlogMeta((prev) => ({
//       ...prev,
//       tags: prev.tags.filter((tag) => tag !== tagToRemove),
//     }));
//   };

//   // State for rich text content using React Quill
//   const [quillContent, setQuillContent] = useState("");

//   // State for banner image preview
//   const [bannerPreview, setBannerPreview] = useState("");

//   // Function to handle title change
//   const handleTitleChange = (e) => {
//     setBlogMeta({
//       ...blogMeta,
//       title: e.target.value,
//     });
//   };

//   // Function to handle tags change
//   const handleTagsChange = (e) => {
//     setBlogMeta({
//       ...blogMeta,
//       tags: e.target.value,
//     });
//   };

//   // Function to handle date change
//   const handleDateChange = (e) => {
//     setBlogMeta({
//       ...blogMeta,
//       publishedDate: e.target.value,
//     });
//   };

//   // Function to handle author change
//   const handleAuthorChange = (e) => {
//     setBlogMeta({
//       ...blogMeta,
//       author: e.target.value,
//     });
//   };

//   // Function to handle banner image upload
//   const handleBannerImageUpload = (e) => {
//     const file = e.target.files[0];

//     if (!file) return;

//     // Check if the file is an image
//     if (!file.type.startsWith("image/")) {
//       alert("❌ Only image files are allowed!");
//       e.target.value = ""; // Reset input field
//       return;
//     }

//     // Convert to base64 for preview and storage
//     const reader = new FileReader();
//     reader.onloadend = () => {
//       const base64String = reader.result;
//       setBlogMeta({
//         ...blogMeta,
//         bannerImage: base64String,
//       });
//       setBannerPreview(base64String);
//     };
//     reader.readAsDataURL(file);
//   };

//   // Function to toggle edit mode
//   const toggleEditMode = () => {
//     setEditMode(!editMode);
//   };

//   // Function to save blog data
//   const saveBlogData = async () => {
//     // Validate required fields
//     if (!blogMeta.title) {
//       alert("Please enter a blog title");
//       return;
//     }

//     if (!quillContent) {
//       alert("Please add some content to your blog");
//       return;
//     }

//     // Prepare the complete blog data to be saved
//     const fullBlogData = {
//       ...blogMeta,
//       content: quillContent, // Save the full HTML content from Quill
//     };

//     try {
//       console.log("fullBlogData", fullBlogData);
//       // Send the blog data to the API
//       const response = await fetch(`${API_BASE_URL}/api/article/add`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(fullBlogData),
//       });

//       const data = await response.json();

//       if (data.success) {
//         alert("Blog post saved successfully!");
//         // Reset the form after successful save
//         setBlogMeta({
//           title: "",
//           publishedDate: new Date().toISOString().split("T")[0],
//           author: "",
//           bannerImage: "",
//         });
//         setQuillContent("");
//         setBannerPreview("");
//         // Redirect to blogs page
//         navigate("/blogs");
//       } else {
//         alert("Error saving blog post: " + data.message);
//       }
//     } catch (error) {
//       console.error("Error saving blog post:", error);
//       alert("Failed to save blog post. Please try again.");
//     }
//   };

//   // Quill editor modules configuration
//   const modules = {
//     toolbar: [
//       [{ font: [] }],
//       [{ header: [1, 2, 3, 4, 5, 6, false] }],
//       [{ size: ["small", false, "large", "huge"] }],
//       ["bold", "italic", "underline", "strike", "blockquote"],
//       [{ color: [] }, { background: [] }],
//       [{ script: "sub" }, { script: "super" }],
//       [
//         { list: "ordered" },
//         { list: "bullet" },
//         { indent: "-1" },
//         { indent: "+1" },
//       ],
//       [{ direction: "rtl" }],
//       [{ align: [] }],
//       ["link", "image", "video"],
//       ["clean"],
//       ["code-block"],
//     ],
//     clipboard: {
//       matchVisual: false,
//     },
//   };

//   // Quill editor formats configuration
//   const formats = [
//     "font",
//     "size",
//     "header",
//     "bold",
//     "italic",
//     "underline",
//     "strike",
//     "blockquote",
//     "list",
//     "bullet",
//     "indent",
//     "link",
//     "image",
//     "video",
//     "color",
//     "background",
//     "script",
//     "code-block",
//     "align",
//     "direction",
//   ];

//   return (
//     <>
//       <div className="d-flex">
//         <SideNav />

//         <div className="blog-page w-100">
//           {/* Admin Controls */}
//           <div className="admin-controls bg-dark text-white py-3">
//             <Container>
//               <div className="d-flex justify-content-between align-items-center">
//                 <div>
//                   <div className="d-flex align-items-center mb-4">
//                     <Link to="/terms">
//                       <Button variant="light" className="me-3">
//                         <FaArrowLeft />
//                       </Button>
//                     </Link>
//                     <h2 className="fw-bold mb-0">Terms and Conditions</h2>
//                   </div>
//                 </div>
//                 <div>
//                   {editMode ? (
//                     <Button variant="success" onClick={saveBlogData}>
//                       <FaSave className="me-2" /> Save Blog Post
//                     </Button>
//                   ) : (
//                     <Button variant="primary" onClick={toggleEditMode}>
//                       <FaEdit className="me-2" /> Edit Blog Post
//                     </Button>
//                   )}
//                 </div>
//               </div>
//             </Container>
//           </div>

//           {/* Banner Image with Title Overlay */}
//           {/* <div className="banner-container position-relative">
//             {editMode ? (
//               <div className="banner-edit bg-light p-4">
//                 <Form.Group className="mb-3">
//                   <Form.Label>Banner Image</Form.Label>
//                   <div className="d-flex flex-column">
//                     <div className="input-group mb-2">
//                       <input
//                         type="file"
//                         className="form-control"
//                         id="bannerImageUpload"
//                         accept="image/*"
//                         onChange={handleBannerImageUpload}
//                       />
//                     </div>
                 
//                   </div>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label>Blog Title</Form.Label>
//                   <Form.Control
//                     type="text"
//                     value={blogMeta.title}
//                     onChange={handleTitleChange}
//                     placeholder="Enter blog title"
//                   />
//                 </Form.Group>
//                 <Row>
//                   <Col md={6}>
//                     <Form.Group className="mb-3">
//                       <Form.Label>Published Date</Form.Label>
//                       <Form.Control
//                         type="date"
//                         value={blogMeta.publishedDate}
//                         onChange={handleDateChange}
//                       />
//                     </Form.Group>
//                   </Col>
//                   <Col md={6}>
//                     <Form.Group className="mb-3">
//                       <Form.Label>Author</Form.Label>
//                       <Form.Control
//                         type="text"
//                         value={blogMeta.author}
//                         onChange={handleAuthorChange}
//                         placeholder="Enter author name"
//                       />
//                     </Form.Group>
//                   </Col>
//                 </Row>
            
//                 <Form.Label>Blog Tags</Form.Label>
//                 <div className="d-flex">
//                   <Form.Control
//                     type="text"
//                     value={tagInput}
//                     onChange={(e) => setTagInput(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         addTag();
//                       }
//                     }}
//                     placeholder="Type tag and press Enter"
//                   />
//                   <Button variant="secondary" onClick={addTag} className="ms-2">
//                     Add
//                   </Button>
//                 </div>

//                 <div className="mt-2">
//                   {blogMeta.tags.map((tag, idx) => (
//                     <Badge
//                       key={idx}
//                       pill
//                       bg="primary"
//                       className="me-2 mb-2"
//                       style={{ cursor: "pointer" }}
//                       onClick={() => removeTag(tag)}
//                     >
//                       {tag} ×
//                     </Badge>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <>
//                 <img
//                   src={blogMeta.bannerImage || "/api/placeholder/1200/400"}
//                   alt={blogMeta.title}
//                   className="banner-image w-100"
//                 />
//                 <div className="banner-overlay position-absolute w-100 h-100 top-0 start-0 d-flex align-items-center">
//                   <Container>
//                     <h1 className="banner-title text-white display-4 fw-bold">
//                       {blogMeta.title}
//                     </h1>
//                     <div className="blog-meta d-flex align-items-center mt-3">
//                       <Badge bg="primary" className="me-2">
//                         {new Date(blogMeta.publishedDate).toLocaleDateString()}
//                       </Badge>
//                       <span className="text-white ms-2">
//                         By {blogMeta.author || "Anonymous"}
//                       </span>
//                     </div>
//                   </Container>
//                 </div>
//               </>
//             )}
//           </div> */}

//           <Container className="py-5">
//             <Row className="justify-content-center">
//               <Col lg={10} xl={8}>
//                 {/* Blog Content */}
//                 <div className="blog-content">
//                   {editMode ? (
//                     <div className="editor-container mb-4">
//                       <h4 className="mb-3">Blog Content</h4>
//                       <ReactQuill
//                         theme="snow"
//                         value={quillContent}
//                         onChange={setQuillContent}
//                         modules={modules}
//                         formats={formats}
//                         style={{
//                           height: "500px",
//                           marginBottom: "60px",
//                         }}
//                         placeholder="Write your amazing blog content here. Add headings, paragraphs, lists, images and more..."
//                       />
//                     </div>
//                   ) : (
//                     <div className="blog-display mt-4">
//                       {/* Render the HTML content from Quill */}
//                       <div
//                         className="ql-editor"
//                         dangerouslySetInnerHTML={{ __html: quillContent }}
//                       />
//                     </div>
//                   )}
//                 </div>

//                 {/* Preview and Publishing Controls */}
//                 {editMode && (
//                   <div className="publishing-controls mt-5 pt-4 border-top">
//                     <div className="d-flex justify-content-between align-items-center">
//                       {/* <Button
//                         variant="outline-secondary"
//                         onClick={toggleEditMode}
//                       >
//                         Preview
//                       </Button> */}
//                       <Button variant="success" onClick={saveBlogData}>
//                         <FaSave className="me-2" /> Save Blog Post
//                       </Button>
//                     </div>
//                   </div>
//                 )}
//               </Col>
//             </Row>
//           </Container>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Addtermscondition;




// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Container, Row, Col, Button } from "react-bootstrap";
// import { FaArrowLeft, FaSave, FaEdit } from "react-icons/fa";
// // import SideNav from "./Nav";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import "react-quill/dist/quill.core.css";
// import API_BASE_URL from "../config";

// function AddTermsCondition() {
//   const navigate = useNavigate();

//   const [editMode, setEditMode] = useState(true);
//   const [quillContent, setQuillContent] = useState("");

//   // Save Terms
//   const saveTerms = async () => {
//     if (!quillContent) {
//       alert(" Please enter Terms and Conditions content");
//       return;
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/terms/add`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ content: quillContent }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         alert("✅ Terms and Conditions saved successfully!");
//         setQuillContent("");
//         navigate("/terms");
//       } else {
//         alert("❌ Failed: " + data.message);
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       alert("❌ Something went wrong while saving Terms.");
//     }
//   };

//   const modules = {
//     toolbar: [
//       [{ header: [1, 2, false] }],
//       ["bold", "italic", "underline", "strike"],
//       [{ list: "ordered" }, { list: "bullet" }],
//       ["link"],
//       ["clean"],
//     ],
//   };

//   return (
//     <div className="d-flex">
//       {/* <SideNav /> */}

//       <div className="w-100">
//         {/* Header */}
//         <div className="bg-dark text-white py-3">
//           <Container>
//             <div className="d-flex justify-content-between align-items-center">
//               <div className="d-flex align-items-center">
//                 <Link to="/terms">
//                   <Button variant="light" className="me-3">
//                     <FaArrowLeft />
//                   </Button>
//                 </Link>
//                 <h2 className="fw-bold mb-0">Terms and Conditions</h2>
//               </div>
//               {editMode ? (
//                 <Button variant="success" onClick={saveTerms}>
//                   <FaSave className="me-2" /> Save
//                 </Button>
//               ) : (
//                 <Button variant="primary" onClick={() => setEditMode(true)}>
//                   <FaEdit className="me-2" /> Edit
//                 </Button>
//               )}
//             </div>
//           </Container>
//         </div>

//         {/* Editor */}
//         <Container className="py-5">
//           <Row className="justify-content-center">
//             <Col lg={10}>
//               {editMode ? (
//                 <ReactQuill
//                   theme="snow"
//                   value={quillContent}
//                   onChange={setQuillContent}
//                   modules={modules}
//                   style={{ height: "400px", marginBottom: "60px" }}
//                   placeholder="Write your Terms and Conditions here..."
//                 />
//               ) : (
//                 <div
//                   className="ql-editor"
//                   dangerouslySetInnerHTML={{ __html: quillContent }}
//                 />
//               )}
//             </Col>
//           </Row>
//         </Container>
//       </div>
//     </div>
//   );
// }

// export default AddTermsCondition;



import React, { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "react-quill/dist/quill.core.css";

function TermsEditor({ value, onChange }) {
  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
      ["clean"],
    ],
  };

  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={onChange}
      modules={modules}
      style={{ height: "400px", marginBottom: "60px" }}
      placeholder="Write your Terms and Conditions here..."
    />
  );
}

export default TermsEditor;

