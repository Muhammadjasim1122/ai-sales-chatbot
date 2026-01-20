// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Button } from 'react-bootstrap';
// import { FaPlus, FaMinus } from 'react-icons/fa';
// // import Car3 from '../assets/carforrent.png';
// import { useLocation, useNavigate } from 'react-router-dom';

// function FairComponent() {
//     const location = useLocation();
//     const navigate = useNavigate();
//     const formDataa = location.state;
//     // console.log(formDataa);

//     // // console.log("Form data from location state:", formDataa);
//     const [phoneHolder, setPhoneHolder] = useState(false);
//     const [babySeatCount, setBabySeatCount] = useState(0);
//     const [cars, setCars] = useState([]);
//     const [fareData, setFareData] = useState(null);
//     const [rent, setRent] = useState(null);
//     const [vatlessrent, setVatlessrent] = useState(null);
//     const [Pvalue, setPvalue] = useState(0);
//     const babySeatPrice = 15;
//     const deposit = 1000;
//     useEffect(() => {
//         setPvalue(phoneHolder ? 10 : 0);
//     }, [phoneHolder]);




//     const { pickupDate, returnDate, pickupStartTime, pickupEndTime, selectedCar, model } = formDataa;

//     useEffect(() => {
//         fetchFareData();
//     }, []);
//     const formdata = new URLSearchParams({
//         vehicleID: selectedCar,
//         startDate: pickupDate,
//         endDate: returnDate,
//         startTime: pickupStartTime + ":00",
//         endTime: pickupEndTime + ":00"
//     });

//     const fetchFareData = () => {
//         fetch('https://www.appicfleet.com/appiccar-apis-ojis/get-fare.php', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/x-www-form-urlencoded',
//             },
//             body: formdata,
//         })
//             .then((response) => response.json())
//             .then((data) => {
//                 if (data.issuccess) {
//                     // setVat(data.vat);
//                     setRent(data.rent);
//                     setVatlessrent(data.vatlessrent);
//                     setFareData(data.data);
//                 } else {
//                     console.error('Error fetching fare details:', data.message);
//                 }
//             })
//             .catch((error) => console.error('Error fetching fare data:', error));
//     };
//     // console.log("fare", fareData);

//     const handleIncreaseSeat = () => {
//         if (babySeatCount < 3) {
//             setBabySeatCount(babySeatCount + 1);
//         }
//     };

//     const handleDecreaseSeat = () => {
//         if (babySeatCount > 0) {
//             setBabySeatCount(babySeatCount - 1);
//         }
//     };

//     const calculateTotal = () => {
//         const DeliveryFee = formDataa.pickupAddressType === 'Delivery' ? 100 : 0;
//         const CollectFee = formDataa.returnAddressType === 'Collect' ? 100 : 0;
//         const deposit = 1000;
//         const babySeatTotal = babySeatCount * babySeatPrice;
//         const phoneHolderTotal = phoneHolder ? Pvalue : 0;

//         return vatlessrent + DeliveryFee + CollectFee + deposit + babySeatTotal + phoneHolderTotal;
//     };
//     const DeliveryFee = formDataa.pickupAddressType === 'Delivery' ? 100 : 0;
//     const CollectFee = formDataa.returnAddressType === 'Collect' ? 100 : 0;
//     const babySeatTotal = babySeatCount * babySeatPrice;
//     const totalForVat = vatlessrent + DeliveryFee + CollectFee + babySeatTotal;
//     const calculateVAT = (total) => {
//         return Math.round(total * 0.05);
//     };
//     const totalRentWithoutVAT = calculateTotal();
//     const vat = calculateVAT(totalForVat);
//     const totalRent = totalRentWithoutVAT + vat;


//     const handleConfirmBooking = () => {

//         //  console.log("Booking confirmed with the following details:", {
//         //   formDataa,
//         //   babySeatCount,
//         //   totalRent,
//         //   vat, 
//         //   vatlessrent
//         // });
//         navigate('/booking', { state: { formDataa, babySeatCount, totalRent, vat, vatlessrent } });
//     };

//     return (
//         <Container style={{ marginTop: '130px' }}>
//             <h1 className='d-flex justify-content-center' >Confirm Booking</h1>
//             <Row className="justify-content-center my-2">
//                 <Col xs={12} md={6} className='d-flex justify-content-center'>
//                     <Card className="p-4 shadow-sm" style={{ width: '80%' }}>
//                         {/* <Card.Img variant="top" src={Car3} /> */}
//                         <Card.Img variant="top" src={formDataa.carImage} />

//                         <Card.Body className="text-center">
//                             <h4>{formDataa.carModel}</h4>
//                             {/* <hr /> */}
//                             <hr />

//                             <Row>
//                                 <Col md={6}>
//                                     <h5>Add-Ons</h5>
//                                     <p>Baby Seat</p>
//                                 </Col>
//                                 <Col md={6} className="text-center">
//                                     <Button variant="outline-secondary" onClick={handleDecreaseSeat}>
//                                         <FaMinus />
//                                     </Button>
//                                     <span className="mx-3">{babySeatCount}</span>
//                                     <Button variant="outline-secondary" onClick={handleIncreaseSeat}>
//                                         <FaPlus />
//                                     </Button>
//                                 </Col>
//                             </Row>
//                             <Row className="mt-3">
//                                 <Col md={6}>
//                                     <p>Phone Holder</p>
//                                 </Col>
//                                 <Col md={6} className="text-center">
//                                     <input
//                                         type="checkbox"
//                                         checked={phoneHolder}
//                                         onChange={() => setPhoneHolder(!phoneHolder)}
//                                     />{' '}
//                                     <span>{Pvalue} AED</span>
//                                 </Col>
//                             </Row>
//                             <hr />

//                             <Row>
//                                 <Col md={6}>
//                                     <h5>Summary</h5>
//                                     <p>Baby Seat</p>
//                                     <p>Phone Holder</p>
//                                     <p>Rental rate</p>
//                                     <p>{formDataa.pickupAddressType}</p>
//                                     <p>{formDataa.returnAddressType}</p>
//                                     <p>Deposit</p>
//                                     <p>VAT</p>
//                                 </Col>
//                                 <Col md={6} className="text-right" style={{ marginTop: '30px' }}>
//                                     <p>{babySeatCount * babySeatPrice} AED</p>
//                                     <p>{Pvalue ? Pvalue : 0}</p>
//                                     <p>{vatlessrent ? vatlessrent : 0}</p>
//                                     <p>{formDataa.pickupAddressType == 'Delivery' ? "100 AED" : ''}</p>
//                                     <p>{formDataa.returnAddressType == 'Collect' ? "100 AED" : ''}</p>
//                                     <p>{deposit}</p>
//                                     <p>{vat}</p>
//                                 </Col>
//                             </Row>
//                             <hr />

//                             <Row>
//                                 <Col md={6}>
//                                     <h5>Total Rent</h5>
//                                 </Col>
//                                 <Col md={6} className="text-right">
//                                     <h5>{totalRent} AED</h5>
//                                 </Col>
//                             </Row>

//                             <Button variant="primary" className="w-100 mt-4" onClick={handleConfirmBooking} style={{ backgroundColor: '#dd3603' }}>
//                                 Confirm Booking
//                             </Button>

//                             {fareData && (
//                                 <div className="mt-4">
//                                     <h5>Fare Details</h5>
//                                     <pre>{JSON.stringify(fareData, null, 2)}</pre>
//                                 </div>
//                             )}
//                         </Card.Body>
//                     </Card>
//                 </Col>
//             </Row>
//         </Container>
//     );
// }

// export default FairComponent;

// ////////////////////////////////////////////////////////////////////////////////////////
// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Button } from 'react-bootstrap';
// import { FaPlus, FaMinus } from 'react-icons/fa';
// import { useLocation, useNavigate } from 'react-router-dom';

// function FairComponent() {
//     const location = useLocation();
//     const navigate = useNavigate();
//     const formDataa = location.state;

//     const [phoneHolder, setPhoneHolder] = useState(false);
//     const [babySeatCount, setBabySeatCount] = useState(0);
//     const [rent, setRent] = useState(0);
//     const [vatlessrent, setVatlessrent] = useState(0);
//     const [Pvalue, setPvalue] = useState(0);
//     const [chauffeurService, setChauffeurService] = useState(false);

//     const babySeatPrice = 15;
//     const deposit = 0;

//     useEffect(() => {
//         console.log("✅ Received formDataa from CarBadge:", formDataa);
//     }, [formDataa]);


//     // Update phone holder price
//     useEffect(() => {
//         setPvalue(phoneHolder ? 10 : 0);
//     }, [phoneHolder]);

//     // Destructure required fields from formDataa
//     const { pickupDate, returnDate, pickupStartTime, pickupEndTime, price, carImage, carModel, selectedCar } = formDataa;

//     // ✅ Calculate days between pickup and return
//     useEffect(() => {
//         const start = new Date(pickupDate);
//         const end = new Date(returnDate);
//         const diffTime = Math.abs(end - start);
//         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1; // at least 1 day

//         const calculatedRent = diffDays * Number(price);
//         setVatlessrent(calculatedRent);
//         setRent(calculatedRent); // same as vatlessrent for now
//     }, [pickupDate, returnDate, price]);

//     // ✅ Calculate total
//     const calculateTotal = () => {
//         const DeliveryFee = formDataa.pickupAddressType === 'Delivery' ? 100 : 0;
//         const CollectFee = formDataa.returnAddressType === 'Collect' ? 100 : 0;
//         const babySeatTotal = babySeatCount * babySeatPrice;
//         const phoneHolderTotal = phoneHolder ? Pvalue : 0;

//         return vatlessrent + DeliveryFee + CollectFee + deposit + babySeatTotal + phoneHolderTotal;
//     };

//     const DeliveryFee = formDataa.pickupAddressType === 'Delivery' ? 100 : 0;
//     const CollectFee = formDataa.returnAddressType === 'Collect' ? 100 : 0;
//     const babySeatTotal = babySeatCount * babySeatPrice;
//     const totalForVat = vatlessrent + DeliveryFee + CollectFee + babySeatTotal;
//     const calculateVAT = (total) => Math.round(total * 0.05);

//     const totalRentWithoutVAT = calculateTotal();
//     const vat = calculateVAT(totalForVat);
//     const totalRent = totalRentWithoutVAT + vat;

//     const handleConfirmBooking = () => {
//         navigate('/booking', {
//             state: {
//                 ...formDataa,
//                 babySeatCount,
//                 phoneHolder,
//                 vat,
//                 vatlessrent,
//                 totalRent,
//                 // deposit,
//                 DeliveryFee,
//                 CollectFee,
//                 babySeatTotal,
//                 phoneHolderPrice: Pvalue,
//             }
//         });
//     };

//     return (
//         <Container style={{ marginTop: '130px' }}>
//             <h1 className='d-flex justify-content-center'>Confirm Booking</h1>
//             <Row className="justify-content-center my-2">
//                 <Col xs={12} md={6} className='d-flex justify-content-center'>
//                     <Card className="p-4 shadow-sm" style={{ width: '80%' }}>
//                         <Card.Img variant="top" src={carImage} />
//                         <Card.Body className="text-center">
//                             <h4>{carModel}</h4>
//                             <hr />

//                             {/* Add-ons */}
//                             <Row>
//                                 <Col md={6}><h5>Add-Ons</h5><p>Baby Seat</p></Col>
//                                 <Col md={6} className="text-center">
//                                     <Button variant="outline-secondary" onClick={() => babySeatCount > 0 && setBabySeatCount(babySeatCount - 1)}><FaMinus /></Button>
//                                     <span className="mx-3">{babySeatCount}</span>
//                                     <Button variant="outline-secondary" onClick={() => babySeatCount < 3 && setBabySeatCount(babySeatCount + 1)}><FaPlus /></Button>
//                                 </Col>
//                             </Row>
//                             <Row className="mt-3">
//                                 <Col md={6}><p>Phone Holder</p></Col>
//                                 <Col md={6} className="text-center">
//                                     <input type="checkbox" checked={phoneHolder} onChange={() => setPhoneHolder(!phoneHolder)} />{' '}
//                                     <span>{Pvalue} OMR</span>
//                                 </Col>
//                             </Row>


//                             <Row className="mt-3">
//                                 <Col md={6}><p>Chauffeur</p></Col>
//                                 <Col md={6} className="text-center">
//                                     <input type="checkbox" checked={phoneHolder} onChange={() => setPhoneHolder(!phoneHolder)} />{' '}
//                                     <span>{Pvalue} OMR</span>
//                                 </Col>
//                             </Row>
//                             <hr />

//                             {/* Summary */}
//                             <Row>
//                                 <Col md={6}>
//                                     <h5>Summary</h5>
//                                     <p>Baby Seat</p>
//                                     <p>Phone Holder</p>
//                                     <p>Rental rate</p>
//                                     <p>VAT</p>
//                                     <p>{formDataa.pickupAddressType}</p>
//                                     <p>{formDataa.returnAddressType}</p>
//                                     {/* <p>Deposit</p> */}
//                                 </Col>
//                                 <Col md={6} className="text-right" style={{ marginTop: '30px' }}>
//                                     <p>{babySeatCount * babySeatPrice} OMR</p>
//                                     <p>{Pvalue ? Pvalue : 0}</p>
//                                     <p>{vatlessrent ? vatlessrent : 0}</p>
//                                          <p>{vat}</p>
//                                     <p>{formDataa.pickupAddressType === 'Delivery' ? "100 OMR" : ''}</p>
//                                     <p>{formDataa.returnAddressType === 'Collect' ? "100 OMR" : ''}</p>
//                                     {/* <p>{deposit}</p> */}
                               
//                                 </Col>
//                             </Row>
//                             <hr />

//                             {/* Total Rent */}
//                             <Row>
//                                 <Col md={6}><h5>Total Rent</h5></Col>
//                                 <Col md={6} className="text-right"><h5>{totalRent} OMR</h5></Col>
//                             </Row>

//                             <Button variant="primary" className="w-100 mt-4" onClick={handleConfirmBooking} style={{ backgroundColor: '#FFC10A' }}>
//                                 Confirm Booking
//                             </Button>
//                         </Card.Body>
//                     </Card>
//                 </Col>
//             </Row>
//         </Container>
//     );
// }

// export default FairComponent;


// add chauffeur  update
///////////////////////////////

// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Button } from 'react-bootstrap';
// import { FaPlus, FaMinus } from 'react-icons/fa';
// import { useLocation, useNavigate } from 'react-router-dom';

// function FairComponent() {
//     const location = useLocation();
//     const navigate = useNavigate();
//     const formDataa = location.state;

//     const [phoneHolder, setPhoneHolder] = useState(false);
//     const [babySeatCount, setBabySeatCount] = useState(0);
//     const [chauffeurService, setChauffeurService] = useState(false);

//     const [rent, setRent] = useState(0);
//     const [vatlessrent, setVatlessrent] = useState(0);
//     const [Pvalue, setPvalue] = useState(0);

//     const babySeatPrice = 15;
//     const phoneHolderPrice = 10;
//     const chauffeurPrice = 20; // ✅ static price for chauffeur
//     const deposit = 0;

//     useEffect(() => {
//         console.log("✅ Received formDataa from CarBadge:", formDataa);
//     }, [formDataa]);

//     // Update phone holder price dynamically
//     useEffect(() => {
//         setPvalue(phoneHolder ? phoneHolderPrice : 0);
//     }, [phoneHolder]);

//     // Destructure required fields from formDataa
//     const { pickupDate, returnDate, price, carImage, carModel } = formDataa;

//     // ✅ Calculate days between pickup and return
//     useEffect(() => {
//         const start = new Date(pickupDate);
//         const end = new Date(returnDate);
//         const diffTime = Math.abs(end - start);
//         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

//         const calculatedRent = diffDays * Number(price);
//         setVatlessrent(calculatedRent);
//         setRent(calculatedRent);
//     }, [pickupDate, returnDate, price]);

//     // ✅ Calculate total rent
//     const calculateTotal = () => {
//         const DeliveryFee = formDataa.pickupAddressType === 'Delivery' ? 100 : 0;
//         const CollectFee = formDataa.returnAddressType === 'Collect' ? 100 : 0;
//         const babySeatTotal = babySeatCount * babySeatPrice;
//         const phoneHolderTotal = phoneHolder ? phoneHolderPrice : 0;
//         const chauffeurTotal = chauffeurService ? chauffeurPrice : 0;

//         return vatlessrent + DeliveryFee + CollectFee + deposit + babySeatTotal + phoneHolderTotal + chauffeurTotal;
//     };

//     const DeliveryFee = formDataa.pickupAddressType === 'Delivery' ? 100 : 0;
//     const CollectFee = formDataa.returnAddressType === 'Collect' ? 100 : 0;
//     const babySeatTotal = babySeatCount * babySeatPrice;
//     const chauffeurTotal = chauffeurService ? chauffeurPrice : 0;

//     const totalForVat = vatlessrent + DeliveryFee + CollectFee + babySeatTotal + chauffeurTotal;
//     const calculateVAT = (total) => Math.round(total * 0.05);

//     const totalRentWithoutVAT = calculateTotal();
//     const vat = calculateVAT(totalForVat);
//     const totalRent = totalRentWithoutVAT + vat;

//     const handleConfirmBooking = () => {
//         navigate('/booking', {
//             state: {
//                 ...formDataa,
//                 babySeatCount,
//                 phoneHolder,
//                 chauffeurService,
//                 vat,
//                 vatlessrent,
//                 totalRent,
//                 DeliveryFee,
//                 CollectFee,
//                 babySeatTotal,
//                 phoneHolderPrice,
//                 chauffeurPrice,
//             }
//         });
//     };

//     return (
//         <Container style={{ marginTop: '130px' }}>
//             <h1 className='d-flex justify-content-center'>Confirm Booking</h1>
//             <Row className="justify-content-center my-2">
//                 <Col xs={12} md={6} className='d-flex justify-content-center'>
//                     <Card className="p-4 shadow-sm" style={{ width: '80%' }}>
//                         <Card.Img variant="top" src={carImage} />
//                         <Card.Body className="text-center">
//                             <h4>{carModel}</h4>
//                             <hr />

//                             {/* Add-ons */}
//                             <Row>
//                                 <Col md={6}><h5>Add-Ons</h5><p>Baby Seat</p></Col>
//                                 <Col md={6} className="text-center">
//                                     <Button variant="outline-secondary" onClick={() => babySeatCount > 0 && setBabySeatCount(babySeatCount - 1)}><FaMinus /></Button>
//                                     <span className="mx-3">{babySeatCount}</span>
//                                     <Button variant="outline-secondary" onClick={() => babySeatCount < 3 && setBabySeatCount(babySeatCount + 1)}><FaPlus /></Button>
//                                 </Col>
//                             </Row>

//                             <Row className="mt-3">
//                                 <Col md={6}><p>Phone Holder</p></Col>
//                                 <Col md={6} className="text-center">
//                                     <input type="checkbox" checked={phoneHolder} onChange={() => setPhoneHolder(!phoneHolder)} />{' '}
//                                     <span>{phoneHolderPrice} OMR</span>
//                                 </Col>
//                             </Row>

//                             <Row className="mt-3">
//                                 <Col md={6}><p>Chauffeur</p></Col>
//                                 <Col md={6} className="text-center">
//                                     <input type="checkbox" checked={chauffeurService} onChange={() => setChauffeurService(!chauffeurService)} />{' '}
//                                     <span>{chauffeurPrice} OMR</span>
//                                 </Col>
//                             </Row>

//                             <hr />

//                             {/* Summary */}
//                             <Row>
//                                 <Col md={6}>
//                                     <h5>Summary</h5>
//                                     <p>Baby Seat</p>
//                                     <p>Phone Holder</p>
//                                     <p>Chauffeur</p>
//                                     <p>Rental rate</p>
//                                     <p>VAT</p>
//                                     <p>{formDataa.pickupAddressType}</p>
//                                     <p>{formDataa.returnAddressType}</p>
//                                 </Col>

//                                 <Col md={6} className="text-right" style={{ marginTop: '30px' }}>
//                                     <p>{babySeatTotal} OMR</p>
//                                     <p>{phoneHolder ? phoneHolderPrice : 0} OMR</p>
//                                     <p>{chauffeurService ? chauffeurPrice : 0} OMR</p>
//                                     <p>{vatlessrent} OMR</p>
//                                     <p>{vat} OMR</p>
//                                     <p>{formDataa.pickupAddressType === 'Delivery' ? "100 OMR" : ''}</p>
//                                     <p>{formDataa.returnAddressType === 'Collect' ? "100 OMR" : ''}</p>
//                                 </Col>
//                             </Row>

//                             <hr />

//                             {/* Total Rent */}
//                             <Row>
//                                 <Col md={6}><h5>Total Rent</h5></Col>
//                                 <Col md={6} className="text-right"><h5>{totalRent} OMR</h5></Col>
//                             </Row>

//                             <Button variant="primary" className="w-100 mt-4" onClick={handleConfirmBooking} style={{ backgroundColor: '#FFC10A' }}>
//                                 Confirm Booking
//                             </Button>
//                         </Card.Body>
//                     </Card>
//                 </Col>
//             </Row>
//         </Container>
//     );
// }

// export default FairComponent;

////////////////////////////////////////////////////
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { FaPlus, FaMinus } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

function FairComponent() {
  const location = useLocation();
  const navigate = useNavigate();
  const formDataa = location.state;

  const [phoneHolder, setPhoneHolder] = useState(false);
  const [babySeatCount, setBabySeatCount] = useState(0);

  // Chauffeur service state
  const [chauffeurService, setChauffeurService] = useState(false);
  const [chauffeurCarType, setChauffeurCarType] = useState(""); // "Saloon" | "SUV"
  const [chauffeurTripType, setChauffeurTripType] = useState(""); // "Inside City" | "Outside City"
  const [extraHours, setExtraHours] = useState(0);

  const [rent, setRent] = useState(0);
  const [vatlessrent, setVatlessrent] = useState(0);
  const [Pvalue, setPvalue] = useState(0);

  const babySeatPrice = 15;
  const phoneHolderPrice = 10;
  const deposit = 0;

  useEffect(() => {
    console.log("✅ Received formDataaaaa:", formDataa);
  }, [formDataa]);

  // Update phone holder price dynamically
  useEffect(() => {
    setPvalue(phoneHolder ? phoneHolderPrice : 0);
  }, [phoneHolder]);

  // Destructure required fields
  const { pickupDate, returnDate, price, carImage, carModel,type,eHours,carMake } = formDataa;

  const displayHours = Math.round(eHours);
  console.log("carrrrrrmake===>:", carMake);


  useEffect(() => {
  if (type) {
    setChauffeurCarType(type);
  }
}, [type]);

  // ✅ Calculate number of rental days
  useEffect(() => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

    const calculatedRent = diffDays * Number(price);
    setVatlessrent(calculatedRent);
    setRent(calculatedRent);
  }, [pickupDate, returnDate, price]);

  // ✅ Chauffeur price logic
  const getChauffeurCharge = () => {
    console.log("chaufferCarType:", chauffeurCarType);
    console.log("chauffeurTripType:", chauffeurTripType);
    console.log("extraHours:", eHours); 
    console.log("chauffeurService:", chauffeurService);


    if (!chauffeurService || !chauffeurCarType || !chauffeurTripType) return 0;

    let basePrice = 0;
    let extraHourPrice = 0;

    if (chauffeurCarType === "Saloon") {
      if (chauffeurTripType === "Inside City") basePrice = 50;
      else if (chauffeurTripType === "Outside City") basePrice = 90;
    //   extraHourPrice = 5;
    } else if (chauffeurCarType === "SUV") {
      if (chauffeurTripType === "Inside City") basePrice = 80;
      else if (chauffeurTripType === "Outside City") basePrice = 130;
    //   extraHourPrice = 10;
    }

    return basePrice;
  };
  const chauffeurPrice = getChauffeurCharge();
  console.log("chauffeurPrice:", chauffeurPrice);


  // ✅ Calculate total
  const calculateTotal = () => {
    const DeliveryFee = formDataa.pickupAddressType === "Delivery" ? 100 : 0;
    const CollectFee = formDataa.returnAddressType === "Collect" ? 100 : 0;
    const babySeatTotal = babySeatCount * babySeatPrice;
    const phoneHolderTotal = phoneHolder ? phoneHolderPrice : 0;
    const chauffeurTotal = getChauffeurCharge();
      const extraHourPrice = chauffeurCarType === "Saloon"?displayHours*5:displayHours*10;


    return vatlessrent + DeliveryFee + CollectFee + deposit + babySeatTotal + phoneHolderTotal + chauffeurTotal+ extraHourPrice;
  };

  const DeliveryFee = formDataa.pickupAddressType === "Delivery" ? 100 : 0;
  const CollectFee = formDataa.returnAddressType === "Collect" ? 100 : 0;
  const babySeatTotal = babySeatCount * babySeatPrice;
  const chauffeurTotal = getChauffeurCharge();
  const extraHourPrice = chauffeurCarType === "Saloon"?displayHours*5:displayHours*10;

  const totalForVat = vatlessrent + DeliveryFee + CollectFee + babySeatTotal + chauffeurTotal+ extraHourPrice;
  const calculateVAT = (total) => Math.round(total * 0.05);
  const vat = calculateVAT(totalForVat);

  const totalRentWithoutVAT = calculateTotal();
  const totalRent = totalRentWithoutVAT + vat;

  const handleConfirmBooking = () => {
    navigate("/booking", {
      state: {
        ...formDataa,
        babySeatCount,
        phoneHolder,
        chauffeurService,
        chauffeurCarType,
        chauffeurTripType,
        extraHours,
        chauffeurTotal,
        vat,
        vatlessrent,
        totalRent,
        DeliveryFee,
        CollectFee,
        babySeatTotal,
        phoneHolderPrice,
        chauffeurPrice,
      },
    });
  };

  return (
    <Container style={{ marginTop: "130px" }}>
      <h1 className="d-flex justify-content-center">Confirm Booking</h1>
      <Row className="justify-content-center my-2">
        <Col xs={12} md={6} className="d-flex justify-content-center">
          <Card className="p-4 shadow-sm" style={{ width: "80%" }}>
            <Card.Img variant="top" src={carImage} />
            <Card.Body className="text-center">
              <h4>{carModel}</h4>
              <hr />

              {/* Add-ons */}
              <Row>
                <Col md={6}>
                  <h5>Add-Ons</h5>
                  <p>Baby Seat</p>
                </Col>
                <Col md={6} className="text-center">
                  <Button
                    variant="outline-secondary"
                    onClick={() => babySeatCount > 0 && setBabySeatCount(babySeatCount - 1)}
                  >
                    <FaMinus />
                  </Button>
                  <span className="mx-3">{babySeatCount}</span>
                  <Button
                    variant="outline-secondary"
                    onClick={() => babySeatCount < 3 && setBabySeatCount(babySeatCount + 1)}
                  >
                    <FaPlus />
                  </Button>
                </Col>
              </Row>

              <Row className="mt-3">
                <Col md={6}>
                  <p>Phone Holder</p>
                </Col>
                <Col md={6} className="text-center">
                  <input
                    type="checkbox"
                    checked={phoneHolder}
                    onChange={() => setPhoneHolder(!phoneHolder)}
                  />{" "}
                  <span>{phoneHolderPrice.toFixed(3)} OMR</span>
                </Col>
              </Row>

              <hr />
              {/* Chauffeur Service */}
              <Row className="mt-3">
                <Col md={6}>
                  <p>Chauffeur Service</p>
                </Col>
                <Col md={6} className="text-center">
                  <input
                    type="checkbox"
                    checked={chauffeurService}
                    onChange={() => setChauffeurService(!chauffeurService)}
                  />{" "}
                  <span>Enable</span>
                </Col>
              </Row>

              {(
                chauffeurService &&
                <>
                  <Row className="mt-3">
                    <Col md={6}><p>Car Type</p></Col>
                    <Col md={6}>
                      {/* <Form.Select
                        value={chauffeurCarType}
                        onChange={(e) => setChauffeurCarType(e.target.value)}
                      >
                        <option value="">Select Type</option>
                        <option value="Saloon">Saloon Car</option>
                        <option value="SUV">SUV</option>
                      </Form.Select> */}
                      <p>{chauffeurCarType}</p>

                    </Col>
                  </Row>

                  <Row className="mt-3">
                    <Col md={6}><p>Trip Type</p></Col>
                    <Col md={6}>
                      <Form.Select
                        value={chauffeurTripType}
                        onChange={(e) => setChauffeurTripType(e.target.value)}
                      >
                        <option value="">Select Trip</option>
                        <option value="Inside City">Inside City (8 hours)</option>
                        <option value="Outside City">Outside City (8 hours)</option>
                      </Form.Select>
                    </Col>
                  </Row>

                  {/* <Row className="mt-3">
                    <Col md={6}><p>Extra Hours</p></Col>
                    <Col md={6}><p>{eHours} hours</p>
                    </Col>
                  </Row> */}

                  <Row className="mt-3">
                    <Col md={6}><strong>Total Chauffeur Charge:</strong></Col>
                    <Col md={6}>{getChauffeurCharge().toFixed(3)} OMR</Col>
                  </Row>
                </>
              )}

              <hr />

              {/* Summary */}
              <Row>
                <Col md={6}>
                  <h5>Summary</h5>
                  <p>Baby Seat</p>
                  <p>Phone Holder</p>
                   <p>Extra Hours</p>
                   <p>Extra Charges</p>
                  <p>Chauffeur Service</p>
                               



                  <p>Rental Rate</p>
                  <p>VAT</p>
                  <p>{formDataa.pickupAddressType}</p>
                  <p>{formDataa.returnAddressType}</p>
                </Col>
                <Col md={6} className="text-right" style={{ marginTop: "30px" }}>
                  <p>{babySeatTotal.toFixed(3)} OMR</p>
                  <p>{phoneHolder ? phoneHolderPrice.toFixed(3) : 0.000} OMR</p>
                  <p>{displayHours} hours</p>
                  <p>{extraHourPrice.toFixed(3)} OMR</p>
                  <p>{chauffeurTotal.toFixed(3)} OMR</p>
                  <p>{vatlessrent.toFixed(3)} OMR</p>
                  <p>{vat.toFixed(3)} OMR</p>
                  
                  <p>{formDataa.pickupAddressType === "Delivery" ? "100 OMR" : ""}</p>
                  <p>{formDataa.returnAddressType === "Collect" ? "100 OMR" : ""}</p>
                </Col>
              </Row>

              <hr />
              {/* Total Rent */}
              <Row>
                <Col md={6}><h5>Total Rent</h5></Col>
                <Col md={6} className="text-right"><h5>{totalRent.toFixed(3)} OMR</h5></Col>
              </Row>

              <Button
                variant="primary"
                className="w-100 mt-4"
                onClick={handleConfirmBooking}
                style={{ backgroundColor: "#FFC10A" }}
              >
                Confirm Booking
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default FairComponent;
