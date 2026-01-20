import React, { useState } from "react";
import { Card, Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaArrowLeft } from "react-icons/fa";
import SideNav from "./Nav";
import { Link, useNavigate } from "react-router-dom";
import Select from "react-select";
import axios from "axios";
import API_BASE_URL from "../config";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import SortableImage from "./SortableImage";
import { useEffect } from "react";
import AddTermsCondition from "./Addtermscondition";


const AddVehicle = () => {
  const navigate = useNavigate();
  const [brandOptions, setBrandOptions] = useState([]);
  const [vehicleData, setVehicleData] = useState({
    vehicleName: "",
    vinSn: "",
    fuelType: "Petrol",
    make: "",
    photo: null,
    logo: [],
    dailyRent: "",
    weeklyRent: "",
    monthlyRent: "",
    hourlyRent: "",
    year: "",
    // model: "",
    color: "",
    chassisNumber: "",
    latitude: "",
    longitude: "",
    date: "",
    insuranceExpiry: "",
    mileage: "",
    features: [""],
    luggage: "3",
    door: "2",
    seat: "2",
    cylinder: "3",
    engine: "",
    plate: "",
    category: [],
    isPopular: false,
    isDiscount: false,
    discountValue: "",
    categoryOptions: [],
    deposit: "",
    dailyKmLimit: "",
    weeklyKmLimit: "",
    monthlyKmLimit: "",
    description: "",
    termsAndConditions: "",
  });

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/category/getcategories`)
      .then((res) => {
        const options = res.data.data.map((category) => ({
          value: category.title,
          label: category.title,
        }));
        setVehicleData((prevData) => ({
          ...prevData,
          categoryOptions: options,
        }));
      })
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/brands/getbrands`)
      .then((res) => {
        const options = res.data.data.map((brand) => ({
          value: brand.title,
          label: brand.title,
        }));
        setBrandOptions(options);
      })
      .catch((err) => console.log(err));
  }, []);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleCategoryChange = (selectedOptions) => {
    setVehicleData((prev) => ({
      ...prev,
      category: selectedOptions.map((option) => option.value),
    }));
  };

  const handleChangeLogo = async (e) => {
    const { name, type, files } = e.target;
    console.log("Logo change initiated with name:", name);

    if (type === "file") {
      const validFiles = Array.from(files).filter((file) =>
        file.type.startsWith("image/")
      );

      if (validFiles.length !== files.length) {
        alert("Only image files are allowed!");
        e.target.value = ""; // Reset input if invalid file is detected
        return;
      }

      // Convert valid image file to base64
      const file = validFiles[0];
      console.log("Processing logo file:", file.name, file.size);
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result;
        console.log("Logo converted to base64, length:", base64String.length);

        setVehicleData((prev) => {
          const updated = {
            ...prev,
            [name]: base64String, // Store single base64 string for logo
          };
          // console.log("vehicleData updated with logo:", !!updated.logo, "field name used:", name); // Confirm it's there
          return updated;
        });
      };

      reader.onerror = (error) => {
        console.error("Error reading file:", error);
      };

      reader.readAsDataURL(file); // Convert file to base64
    }
  };

  // Handle input changes
  const handleChange = async (e) => {
    const { name, type, files } = e.target;

    if (type === "file") {
      const validFiles = Array.from(files).filter((file) =>
        file.type.startsWith("image/")
      );

      if (validFiles.length !== files.length) {
        alert("Only image files are allowed!");
        e.target.value = ""; // Reset input if invalid file is detected
        return;
      }

      // Convert valid image files to base64
      const base64Promises = validFiles.map((file) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result); // Base64 string
          reader.onerror = reject;
          reader.readAsDataURL(file); // Convert file to base64
        });
      });

      try {
        const base64Array = await Promise.all(base64Promises);
        setVehicleData((prev) => ({
          ...prev,
          // [name]: base64Array , // Store base64 strings
          [name]: name === "photo" ? base64Array : base64Array[0],
          // [name]: [...prev[name], ...base64Array],
        }));
      } catch (error) {
        console.error("Error converting files to base64:", error);
      }
    } else {
      setVehicleData((prev) => ({
        ...prev,
        [name]: e.target.value,
      }));
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      setVehicleData((prev) => {
        const oldIndex = prev.photo.indexOf(active.id);
        const newIndex = prev.photo.indexOf(over.id);

        const newPhotoArray = arrayMove(prev.photo, oldIndex, newIndex);
        return {
          ...prev,
          photo: newPhotoArray,
        };
      });
    }
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;

    setVehicleData((prev) => ({
      ...prev,
      [name]: checked,
      ...(name === "isDiscount" && !checked ? { discountValue: "" } : {}), // Reset discount type when unchecking Discount
    }));
  };

  const handleDiscountChange = (e) => {
    setVehicleData((prev) => ({
      ...prev,
      discountValue: e.target.value,
    }));
    console.log("Discount Value", vehicleData);
  };

  const handleFeaturesChange = (selectedOptions) => {
    setVehicleData((prevData) => ({
      ...prevData,
      features: selectedOptions.map((option) => option.value),
    }));
  };

  // Handle form submission

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Log the entire vehicleData before submission
    console.log("vehicleData before submit:", vehicleData);
    console.log("Logo exists in vehicleData:", !!vehicleData.logo);
    console.log(
      "Logo field name in vehicleData:",
      Object.keys(vehicleData).find(
        (key) =>
          vehicleData[key] &&
          typeof vehicleData[key] === "string" &&
          vehicleData[key].startsWith("data:image")
      )
    );

    // Create payload
    const payload = {
      ...vehicleData,
    };

    // Make sure 'photos' is correctly named
    if (vehicleData.photo) {
      payload.photos = vehicleData.photo;
    }

    // Explicitly ensure logo is included
    console.log("Payload after creation:", payload);
    console.log("Logo exists in payload:", !!payload.logo);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/vehicle/addvehicle`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      navigate("/vehicles");
      alert(response.data.message);
    } catch (error) {
      console.error("❌ Error submitting vehicle:", error);
      alert("Failed to submit form! " + error.message);
    }
  };

  const handleDeleteImage = (id) => {
    console.log("Deleted");
    setVehicleData((prevData) => ({
      ...prevData,
      photo: prevData.photo.filter((img) => img !== id),
    }));
  };

  const featuresOptions = [
    { value: "tinted_windows", label: "Tinted Windows" },
    { value: "convertible", label: "Convertible" },
    { value: "apple_carplay", label: "Apple Carplay" },
    { value: "cruise_control", label: "Cruise Control" },
    { value: "premium_audio", label: "Premium Audio" },
    { value: "parking_assist", label: "Parking Assist" },
    { value: "parking_sensors", label: "Parking Sensors" },
    { value: "sunroof", label: "Sunroof / Moonroof" },
    { value: "reverse_camera", label: "Reverse Camera" },
    { value: "paddle_shift", label: "Paddle Shift (Tiptronic)" },
  ];

  return (
    <>
      <div className="d-flex">
        <SideNav />
        <Container fluid className="p-4" style={{ backgroundColor: "#f7f7f7" }}>
          <div className="d-flex align-items-center mb-4">
            <Link to="/vehicles">
              <Button variant="light" className="me-3">
                <FaArrowLeft />
              </Button>
            </Link>

            <h2 className="fw-bold mb-0">Add Vehicle</h2>
          </div>

          <Card className="shadow-sm">
            <Card.Header className="custom-header">
              <h5 className="fw-bold mb-0">Identification</h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Vehicle Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="vehicleName"
                        value={vehicleData.vehicleName}
                        onChange={handleChange}
                        placeholder="Enter vehicle name"
                        required
                      />
                    </Form.Group>

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Plate No</Form.Label>
                      <Form.Control
                        type="text"
                        name="vinSn"
                        value={vehicleData.vinSn}
                        onChange={handleChange}
                        placeholder="Enter VIN/SN"
                        required
                      />
                    </Form.Group> */}

                    <Form.Group className="mb-3">
                      <Form.Label>Vehicle Category</Form.Label>
                      <Select
                        isMulti
                        name="category"
                        options={vehicleData.categoryOptions}
                        value={vehicleData.categoryOptions.filter((option) =>
                          vehicleData.category.includes(option.value)
                        )}
                        onChange={handleCategoryChange}
                        className="basic-multi-select"
                        classNamePrefix="select"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Fuel Type</Form.Label>
                      <Form.Select
                        name="fuelType"
                        value={vehicleData.fuelType}
                        onChange={handleChange}
                        required
                      >
                        <option>Petrol</option>
                        <option>Diesel</option>
                      </Form.Select>
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Check
                        type="checkbox"
                        label="Popular Vehicle"
                        name="isPopular"
                        checked={vehicleData.isPopular}
                        onChange={handleCheckboxChange}
                      />
                    </Form.Group>

                    {/* Discount Checkbox */}
                    <Form.Group className="mb-3">
                      <Form.Check
                        type="checkbox"
                        label=" Discount"
                        name="isDiscount"
                        checked={vehicleData.isDiscount}
                        onChange={handleCheckboxChange}
                      />
                    </Form.Group>

                    {/* Show Discount Dropdown Only If "Apply Discount" is Checked */}
                    {vehicleData.isDiscount && (
                      <Form.Group className="mb-3">
                        <Form.Label>Add Discount in Percentage </Form.Label>
                        <Form.Control
                          type="number"
                          name="discountValue"
                          value={vehicleData.discountValue}
                          onChange={handleDiscountChange}
                        />
                      </Form.Group>
                    )}

                    <Form.Group className="mb-3">
                      <Form.Label>Make</Form.Label>
                      <Form.Select
                        name="make"
                        value={vehicleData.make}
                        onChange={handleChange}
                      >
                        <option value="">Select Brand</option>
                        {brandOptions.map((brand, index) => (
                          <option key={index} value={brand.value}>
                            {brand.label}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Photo</Form.Label>
                      <Form.Control
                        type="file"
                        name="photo"
                        onChange={handleChange}
                        accept="image/*"
                        multiple
                        required
                      />
                      <Form.Text className="text-muted d-block mt-1">
                        Recommended size: <strong>257px × 170px</strong>
                      </Form.Text>
                      {vehicleData.photo && vehicleData.photo.length > 0 && (
                        <DndContext
                          sensors={sensors}
                          collisionDetection={closestCenter}
                          onDragEnd={handleDragEnd}
                        >
                          <SortableContext
                            items={vehicleData.photo}
                            strategy={verticalListSortingStrategy}
                          >
                            <div
                              style={{
                                display: "flex",
                                gap: "10px",
                                flexWrap: "wrap",
                              }}
                            >
                              {vehicleData.photo.map((img, index) => (
                                <SortableImage
                                  key={img}
                                  id={img}
                                  index={index}
                                />
                              ))}
                            </div>
                          </SortableContext>
                        </DndContext>
                      )}
                    </Form.Group> */}

                    {/* ------------------------- */}
                    <Form.Group className="mb-3">
                      <Form.Label>Photo</Form.Label>
                      <Form.Control
                        type="file"
                        name="photo"
                        onChange={handleChange}
                        accept="image/*"
                        multiple
                        required
                      />
                      <Form.Text className="text-muted d-block mt-1">
                        Recommended size: <strong>257px × 170px</strong>
                      </Form.Text>
                      {/* DnD Drag and Drop */}
                      {vehicleData.photo && vehicleData.photo.length > 0 && (
                        <DndContext
                          sensors={sensors}
                          collisionDetection={closestCenter}
                          onDragEnd={handleDragEnd}
                        >
                          <SortableContext
                            items={vehicleData.photo}
                            strategy={verticalListSortingStrategy}
                          >
                            <div
                              style={{
                                display: "flex",
                                gap: "10px",
                                flexWrap: "wrap",
                              }}
                            >
                              {vehicleData.photo.map((img, index) => (
                                <SortableImage
                                  key={img}
                                  id={img}
                                  index={index}
                                  onDelete={handleDeleteImage}
                                />
                              ))}
                            </div>
                          </SortableContext>
                        </DndContext>
                      )}
                    </Form.Group>

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Photo</Form.Label>
                      <Form.Control
                        type="file"
                        name="photo"
                        onChange={handleChange}
                        accept="image/*"
                        multiple
                        required
                      />
                      <Form.Text className="text-muted d-block mt-1">
                        Recommended size: <strong>257px × 170px</strong>
                      </Form.Text>
                      {vehicleData.photo && vehicleData.photo.length > 0 && (
                        <DndContext
                          sensors={sensors}
                          collisionDetection={closestCenter}
                          onDragEnd={handleDragEnd}
                        >
                          <SortableContext
                            items={vehicleData.photo}
                            strategy={verticalListSortingStrategy}
                          >
                            <div
                              style={{
                                display: "flex",
                                gap: "10px",
                                flexWrap: "wrap",
                              }}
                            >
                              {vehicleData.photo.map((img, index) => (
                                <SortableImage
                                  key={img}
                                  id={img}
                                  index={index}
                                  image={img} // Add image prop
                                  onDelete={handleDeleteImage} // Add onDelete prop
                                />
                              ))}
                            </div>
                          </SortableContext>
                        </DndContext>
                      )}
                    </Form.Group> */}

                    <Form.Group className="mb-3">
                      <Form.Label>Logo</Form.Label>
                      <Form.Control
                        type="file"
                        name="logo"
                        onChange={handleChangeLogo}
                        accept="image/*"
                        required
                      />
                      <Form.Text className="text-muted d-block mt-1">
                        Recommended size: <strong>257px × 170px</strong>
                      </Form.Text>
                    </Form.Group>

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Hourly Rent</Form.Label>
                      <Form.Control
                        type="number"
                        name="hourlyRent"
                        value={vehicleData.hourlyRent}
                        onChange={handleChange}
                        placeholder="Enter hourly rent"
                        // required
                      />
                    </Form.Group> */}

                    <Form.Group className="mb-3">
                      <Form.Label>Daily Rent</Form.Label>
                      <Form.Control
                        type="number"
                        name="dailyRent"
                        value={vehicleData.dailyRent}
                        onChange={handleChange}
                        placeholder="Enter daily rent"
                        required
                      />
                    </Form.Group>

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Weekly Rent</Form.Label>
                      <Form.Control
                        type="number"
                        name="weeklyRent"
                        value={vehicleData.weeklyRent}
                        onChange={handleChange}
                        placeholder="Enter weekly rent"
                        required
                      />
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Monthly Rent</Form.Label>
                      <Form.Control
                        type="number"
                        name="monthlyRent"
                        value={vehicleData.monthlyRent}
                        onChange={handleChange}
                        placeholder="Enter monthly rent"
                        required
                      />
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Engine</Form.Label>
                      <Form.Select
                        name="engine"
                        value={vehicleData.engine}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Engine</option>
                        <option value="1.0">1.0</option>
                        <option value="1.2">1.2</option>
                        <option value="1.3">1.3</option>
                        <option value="1.5">1.5</option>
                        <option value="1.6">1.6</option>
                        <option value="1.8">1.8</option>
                        <option value="2.0">2.0</option>
                        <option value="2.5">2.5</option>
                        <option value="3.0">3.0</option>
                        <option value="3.5">3.5</option>
                        <option value="4.0">4.0</option>
                        <option value="4.5">4.5</option>
                        <option value="5.0">5.0</option>
                      </Form.Select>
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Description</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="description"
                        value={vehicleData.description}
                        onChange={handleChange}
                        placeholder="Enter vehicle description"
                        required
                      />
                    </Form.Group> */}
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Plate No</Form.Label>
                      <Form.Control
                        type="text"
                        name="plate"
                        value={vehicleData.plate}
                        onChange={handleChange}
                        placeholder="Enter Plate No"
                      // required
                      />
                    </Form.Group>
                    {/* <Form.Group className="mb-3">
                      <Form.Label>Year</Form.Label>
                      <Form.Control
                        type="number"
                        name="year"
                        value={vehicleData.year}
                        onChange={handleChange}
                        placeholder="Enter year"
                        required
                      />
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Model</Form.Label>
                      <Form.Control
                        type="text"
                        name="model"
                        value={vehicleData.model}
                        onChange={handleChange}
                        placeholder="Enter model"
                        required
                      />
                    </Form.Group> */}

                    <Form.Group className="mb-3">
                      <Form.Label>Color</Form.Label>
                      <Form.Control
                        type="text"
                        name="color"
                        value={vehicleData.color}
                        onChange={handleChange}
                        placeholder="Enter color"
                      />
                    </Form.Group>

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Chassis Number</Form.Label>
                      <Form.Control
                        type="text"
                        name="chassisNumber"
                        value={vehicleData.chassisNumber}
                        onChange={handleChange}
                        placeholder="Enter chassis number"
                      />
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Latitude</Form.Label>
                      <Form.Control
                        type="text"
                        name="latitude"
                        value={vehicleData.latitude}
                        onChange={handleChange}
                        placeholder="Enter latitude"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Longitude</Form.Label>
                      <Form.Control
                        type="text"
                        name="longitude"
                        value={vehicleData.longitude}
                        onChange={handleChange}
                        placeholder="Enter longitude"
                      />
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label> Date</Form.Label>
                      <Form.Control
                        type="date"
                        name="date"
                        value={vehicleData.date}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Vehicle Features</Form.Label>
                      <Select
                        isMulti
                        name="features"
                        options={featuresOptions}
                        value={featuresOptions.filter((option) =>
                          vehicleData.features.includes(option.value)
                        )}
                        onChange={handleFeaturesChange}
                        className="basic-multi-select"
                        classNamePrefix="select"
                      />
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Mileage</Form.Label>
                      <Form.Control
                        type="number"
                        name="mileage"
                        value={vehicleData.mileage}
                        onChange={handleChange}
                        placeholder="Enter mileage"
                        min="0"
                        // required
                      />
                    </Form.Group> */}

                    <Form.Group className="mb-3">
                      <Form.Label>Luggage Capacity (Bags)</Form.Label>
                      <Form.Select
                        name="luggage"
                        value={vehicleData.fuelType}
                        onChange={handleChange}
                      >
                        <option>2</option>
                        <option>3</option>
                        <option>4</option>
                        <option>5</option>
                      </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Doors</Form.Label>
                      <Form.Select
                        name="door"
                        value={vehicleData.door}
                        onChange={handleChange}
                      >
                        <option>2</option>
                        <option>3</option>
                        <option>4</option>
                        <option>5</option>
                      </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Seats</Form.Label>
                      <Form.Select
                        name="seat"
                        value={vehicleData.seat}
                        onChange={handleChange}
                      >
                        <option>2</option>
                        <option>4</option>
                        <option>5</option>
                        <option>6</option>
                        <option>7</option>
                        <option>8</option>
                        <option>9</option>
                      </Form.Select>
                    </Form.Group>
                    {/* 
                    <Form.Group className="mb-3">
                      <Form.Label>Cylinders</Form.Label>
                      <Form.Select
                        name="cylinder"
                        value={vehicleData.cylinder}
                        onChange={handleChange}
                      >
                        <option>3</option>
                        <option>4</option>
                        <option>6</option>
                        <option>8</option>
                        <option>10</option>
                        <option>12</option>
                      </Form.Select>
                    </Form.Group> */}

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Add Deposit</Form.Label>
                      <Form.Control
                        type="number"
                        name="deposit"
                        value={vehicleData.deposit}
                        onChange={handleChange}
                        placeholder="Enter deposite Value"
                        required
                      />
                    </Form.Group> */}
                    <Form.Group className="mb-3">
                      <Form.Label>Daily Kilometer Limit</Form.Label>
                      <Form.Control
                        type="number"
                        name="dailyKmLimit"
                        value={vehicleData.dailyKmLimit}
                        onChange={handleChange}
                        placeholder="Enter daily Kilometer Limit "
                        required
                      />
                    </Form.Group>

                    {/* <Form.Group className="mb-3">
  <Form.Label>Terms and Conditions</Form.Label>
  <Form.Control
    as="textarea"
    rows={6} // controls the height
    name="termsAndConditions"
    value={vehicleData.termsAndConditions}
    onChange={handleChange}
    placeholder="Write Terms and Conditions here..."
    required
  />
</Form.Group> */}
                    <AddTermsCondition
                      value={vehicleData.termsAndConditions}
                      onChange={(e) => handleChange({
                        target: { name: "termsAndConditions", value: e }
                      })}
                    />

                    {/* <Form.Group className="mb-3">
                      <Form.Label>Weekly Kilometer Limit</Form.Label>
                      <Form.Control
                        type="number"
                        name="weeklyKmLimit"
                        value={vehicleData.weeklyKmLimit}
                        onChange={handleChange}
                        placeholder="Enter weekly Kilometer Limit "
                        required
                      />
                    </Form.Group> */}
                    {/* <Form.Group className="mb-3">
                      <Form.Label>Monthly Kilometer Limit</Form.Label>
                      <Form.Control
                        type="number"
                        name="monthlyKmLimit"
                        value={vehicleData.monthlyKmLimit}
                        onChange={handleChange}
                        placeholder="Enter monthly Kilometer Limit"
                        required
                      />
                    </Form.Group> */}
                  </Col>
                </Row>

                <div className="d-flex justify-content-end mt-4 ">
                  <Button className="custom-header" type="submit">
                    Save Vehicle
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </>
  );
};

export default AddVehicle;
