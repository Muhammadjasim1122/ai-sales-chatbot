import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Container, Card } from "react-bootstrap";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const handleEdit = (vehicle) => {
    setSelectedVehicle(vehicle);
    setShowEditModal(true);
  };

  const handleDeleteConfirm = (vehicle) => {
    setSelectedVehicle(vehicle);
    setShowDeleteConfirm(true);
  };

  // const handleDelete = async () => {
  //   if (!selectedVehicle) return;

  //   try {
  //     const response = await fetch(
  //       `${API_BASE_URL}/api/vehicle/deletevehicle/${selectedVehicle._id}`,
  //       {
  //         method: "DELETE",
  //       }
  //     );

  //     const data = await response.json();

  //     if (data.success) {
  //       setVehicles(vehicles.filter((v) => v._id !== selectedVehicle._id));
  //       setShowDeleteConfirm(false);
  //     } else {
  //       console.error("Error deleting vehicle:", data.message);
  //     }
  //   } catch (error) {
  //     console.error("Error deleting vehicle:", error);
  //   }
  // };

  const handleDelete = async () => {
    if (!selectedVehicle) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/vehicle/deletevehicle/${selectedVehicle._id}`,
        {
          method: "POST", // Changed from DELETE to POST
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setVehicles(vehicles.filter((v) => v._id !== selectedVehicle._id));
        setShowDeleteConfirm(false);
      } else {
        console.error("Error deleting vehicle:", data.message);
      }
    } catch (error) {
      console.error("Error deleting vehicle:", error);
    }
  };

  const fetchVehicle = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/vehicle/getvehicles`
      );
      const vehicleData = response.data.data || [];
      setVehicles(vehicleData);
      console.log("✅ Vehicles Data:", vehicleData);
    } catch (error) {
      console.error("❌ Error fetching Vehicles:", error);
      setVehicles([]);
    }
  };

  useEffect(() => {
    fetchVehicle();
  }, []);
  const handleTogglePublish = async (vehicleId, isPublished) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/vehicle/publishvehicle/${vehicleId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isPublished }),
      });

      const data = await response.json();

      if (data.success) {
        // alert(`Vehicle ${isPublished ? "published" : "unpublished"} successfully!`);

        // Update the local state without reloading
        setVehicles(prevVehicles =>
          prevVehicles.map(vehicle =>
            vehicle._id === vehicleId ? { ...vehicle, isPublished } : vehicle
          )
        );
      } else {
        alert("Failed to update publish status.");
      }
    } catch (err) {
      console.error("Error publishing vehicle:", err);
      alert("Error occurred while updating publish status.");
    }
  };


  return (
    <Container className="p-4">
      <Card className="shadow-sm mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">Vehicles</h2>
          <Link to="/addvehicle" className="text-decoration-none">
            <Button
              variant="primary"
              className="d-flex align-items-center"
              style={{ backgroundColor: "#e78f13", border: "none" }}
            >
              <FaPlus className="me-2" /> Add Vehicle
            </Button>
          </Link>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Table striped bordered hover responsive className="mb-0">
          <thead className="custom-header">
            <tr>
              <th>#</th>
              <th>Plate No</th>
              <th>Color</th>
              {/* <th>Model</th> */}
              <th>Make</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.length > 0 ? (
              vehicles.map((vehicle, index) => (
                <tr key={vehicle._id}>
                  <td>{index + 1}</td>
                  {/* <td>
                    <Link to={`/vehicle-detail?id=${vehicle._id}`}>
                      {vehicle.plate}
                    </Link>
                  </td> */}
                  <td>{vehicle.plate}</td>
                  <td>{vehicle.color}</td>
                  {/* <td>{vehicle.model}</td> */}
                  <td>{vehicle.make}</td>
                  <td>{vehicle.category}</td>
                  <td className="d-flex">
                    <Link
                      to={`/edit-vehicle?id=${vehicle._id}`}
                      className="text-decoration-none"
                    >
                      <Button
                        variant="outline-warning"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(vehicle)}
                      >
                        <FaEdit />
                      </Button>
                    </Link>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDeleteConfirm(vehicle)}
                    >
                      <FaTrash />
                    </Button>
                    <div className="form-check mt-2 ms-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={vehicle.isPublished}
                        onChange={(e) =>
                          handleTogglePublish(vehicle._id, e.target.checked)
                        }
                        id={`publishCheck-${vehicle._id}`}
                      />
                      <label
                        className="form-check-label"
                        htmlFor={`publishCheck-${vehicle._id}`}
                      >
                      </label>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No vehicles found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card>

      {selectedVehicle && (
        <Modal
          show={showEditModal}
          onHide={() => setShowEditModal(false)}
          centered
        >
          <Modal.Header closeButton className="border-0">
            <Modal.Title className="fw-bold">Edit Vehicle</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Plate No</Form.Label>
                <Form.Control
                  type="text"
                  defaultValue={selectedVehicle.plateNo}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Color</Form.Label>
                <Form.Control
                  type="text"
                  defaultValue={selectedVehicle.color}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Model</Form.Label>
                <Form.Control
                  type="text"
                  defaultValue={selectedVehicle.model}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Make</Form.Label>
                <Form.Control type="text" defaultValue={selectedVehicle.make} />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer className="border-0">
            <Button variant="light" onClick={() => setShowEditModal(false)}>
              Close
            </Button>
            <Button variant="success">Update</Button>
          </Modal.Footer>
        </Modal>
      )}

      {selectedVehicle && (
        <Modal
          show={showDeleteConfirm}
          onHide={() => setShowDeleteConfirm(false)}
          centered
        >
          <Modal.Header closeButton className="border-0">
            <Modal.Title className="fw-bold">Confirm Delete</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete{" "}
            <strong>{selectedVehicle.plateNo}</strong>?
          </Modal.Body>
          <Modal.Footer className="border-0">
            <Button variant="light" onClick={() => setShowDeleteConfirm(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Yes, Delete
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Container>
  );
};

export default VehicleList;
