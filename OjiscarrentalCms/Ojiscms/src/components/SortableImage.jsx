// import { useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";

// const SortableImage = ({ id, index }) => {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//   } = useSortable({ id });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     width: "150px",
//     height: "100px",
//     border: "2px solid #ccc",
//     borderRadius: "8px",
//     overflow: "hidden",
//     cursor: "grab",
//   };

//   return (
//     <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
//       <img
//         src={id}
//         alt={`img-${index}`}
//         style={{ width: "100%", height: "100%", objectFit: "cover" }}
//       />
//     </div>
//   );
// };

// export default SortableImage;

// import { useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";

// const SortableImage = ({ id, index, image, onDelete }) => {
//   const { attributes, listeners, setNodeRef, transform, transition } =
//     useSortable({ id });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     width: "150px",
//     height: "100px",
//     border: "2px solid #ccc",
//     borderRadius: "8px",
//     overflow: "hidden",
//     cursor: "grab",
//     position: "relative",
//   };

//   const handleDeleteClick = (e) => {
//     e.stopPropagation(); // Prevent drag-and-drop events
//     e.preventDefault(); // Prevent form validation or focus shifts
//     console.log("Delete button clicked for image:", id); // Debug log
//     onDelete(id); // Call the delete handler
//   };

//   return (
//     <div style={{ position: "relative", display: "inline-block" }}>
//       <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
//         <img
//           src={image}
//           alt={`img-${index}`}
//           style={{ width: "100%", height: "100%", objectFit: "cover" }}
//         />
//       </div>
//       <button
//         onClick={handleDeleteClick}
//         onMouseDown={(e) => e.stopPropagation()} // Prevent drag initiation
//         style={{
//           position: "absolute",
//           top: "0px",
//           right: "0px",
//           background: "red",
//           color: "white",
//           border: "none",
//           borderRadius: "50%",
//           width: "20px",
//           height: "20px",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           cursor: "pointer",
//           fontSize: "14px",
//           lineHeight: "1",
//           zIndex: 1, // Ensure button is above image
//         }}
//         aria-label={`Delete image ${index + 1}`}
//       >
//         ×
//       </button>
//     </div>
//   );
// };

// export default SortableImage;

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// const SortableImage = ({ id, index }) => {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//   } = useSortable({ id });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     width: "150px",
//     height: "100px",
//     border: "2px solid #ccc",
//     borderRadius: "8px",
//     overflow: "hidden",
//     cursor: "grab",
//   };

//   return (
//     <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
//       <img
//         src={id}
//         alt={`img-${index}`}
//         style={{ width: "100%", height: "100%", objectFit: "cover" }}
//       />
//     </div>
//   );
// };

const SortableImage = ({ id, index, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    width: "150px",
    height: "100px",
    border: "2px solid #ccc",
    borderRadius: "8px",
    overflow: "hidden",
    cursor: "grab",
    position: "relative",
  };

  const crossStyle = {
    position: "absolute",
    top: "4px",
    right: "4px",
    backgroundColor: "#fff",
    border: "1px solid #999",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    textAlign: "center",
    lineHeight: "18px",
    fontSize: "14px",
    cursor: "pointer",
    zIndex: 10,
  };

  return (
    <>
      <div>
      <div className="position-relative">
  <span
    onClick={(e) => {
      e.stopPropagation(); // Prevent drag event
      onDelete(id);
    }}
    style={{
      position: "absolute",
      top: "5px",
      right: "5px",
      backgroundColor: "#fff",
      border: "1px solid #ccc",
      borderRadius: "50%",
      width: "24px",
      height: "24px",
      textAlign: "center",
      lineHeight: "22px",
      cursor: "pointer",
      zIndex: 10,
    }}
  >
    ✖
  </span>
</div>

        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
          {/* <span style={crossStyle} onClick={() => onDelete(id)}>✖</span> */}
          <img
            src={id}
            alt={`img-${index}`}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    </>
  );
};
export default SortableImage;
