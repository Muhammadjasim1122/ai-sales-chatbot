import { useState, useEffect } from "react";
import AddCardForm from "./AddCardForm";
import CardList from "./CardList";
import { useLocation, useNavigate } from "react-router-dom";
import { Modal, Button } from 'react-bootstrap';

const PaymentCom = () => {
    const [show, setShow] = useState(false);
    const location = useLocation();
    const { totalRent } = location.state || {};
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddCardForm, setShowAddCardForm] = useState(false);
    const [paymentError, setPaymentError] = useState(null);
    const [selectedCard, setSelectedCard] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const navigate = useNavigate();

    // const userID = "340";
    // const authID = "hzH5tVYnD3TGhEffZhWZnz8jEpj2";
    const userID = localStorage.getItem("userID");
    const authID = localStorage.getItem("authID");
    // console.log("userId",userID)
    // console.log("authID",authID)

    useEffect(() => {
        const fetchCards = async () => {
            try {
                const formData = new FormData();
                formData.append("userID", userID);
                formData.append("authID", authID);
                const response = await fetch("https://www.appicfleet.com/appiccar-apis-ojis/get-card.php", {
                    method: "POST",
                    body: formData,
                });

                const data = await response.json();
                if (data) {
                    setCards(data?.data);
                } else {
                    setCards([]);
                }
                setLoading(false);
            } catch (error) {
                setPaymentError("Error fetching cards.");
                setLoading(false);
            }
        };

        fetchCards();
    }, [userID, authID]);

    const handleAddCardClick = () => {
        setShowAddCardForm(true);
    };

    const handleCardSelect = (card) => {
        setSelectedCard(card);
        setShow(true);
    };

    const handlePaymentConfirmation = async () => {
        // console.log('selected card===>>>>', selectedCard);
        if (!selectedCard) {
            alert("Please select a card.");
            return;
        }

        setIsProcessing(true);
        try {
            const date = selectedCard.dateyear;
            const [month, year] = date.split('/');
            const formData = new FormData();
            formData.append("number", selectedCard.number);
            formData.append("exp_month", month);
            formData.append("exp_year", year);
            formData.append("cvc", selectedCard.cvc);
            const response = await fetch("https://www.appicfleet.com/appiccar-apis-ojis/stripe-transaction.php", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            // console.log("Stripe Data",data); 
            if (data.issuccess) {
                alert("Payment successful!");
                setShow(false);
                // navigate('/');
                navigate('/bookingdetail');

            } else {
                setPaymentError(data.message || "Payment failed.");
            }
        } catch (error) {
            setPaymentError("Error processing payment.");
        }
        setIsProcessing(false);
    };
    // console.log("setSelectedCard", selectedCard)

    return (
        <div className="payment-container" style={{ marginTop: "120px" }}>
            <h2>Complete Your Payment</h2>
            <h5 style={{ color: '#dd3603' }}>Total Rent: {`${totalRent} OMR`}</h5>

            {loading && <p>Loading cards...</p>}
            {paymentError && <p style={{ color: "red" }}>{paymentError}</p>}

            <CardList cards={cards} onSelectCard={handleCardSelect} />

            {showAddCardForm && <AddCardForm userID={userID} />}

            {/* Show Payment Confirmation Button only if a card is selected */}
            {/* {selectedCard && ( */}
            {/* <div>
                <button onClick={handlePaymentConfirmation} disabled={isProcessing}>
                    {isProcessing ? "Processing..." : "Confirm Payment"}
                </button>
            </div> */}
            <div>
                {!showAddCardForm ?
                    <button onClick={handleAddCardClick} style={{ backgroundColor: '#dd3603' }}>Add Payment Card</button> : ''
                }
            </div>


            {selectedCard && (
                <div className="modal-overlay" onClick={handleShow}>
                    <Modal
                        show={show}
                        onHide={() => setSelectedCard(null)}
                        centered
                        backdrop="static"
                        keyboard={false}
                    >
                        <Modal.Title>Card Details</Modal.Title>
                        <Modal.Body>
                            <p><strong>Card Type:</strong> {selectedCard.type}</p>
                            <p><strong>Card Number:</strong>{selectedCard.number}</p>
                            <p><strong>Expiration Date:</strong> {selectedCard.dateyear}</p>
                            <p><strong>CVC:</strong>{selectedCard?.cvc}</p>
                            <p><strong>Total Rent:</strong> {`${totalRent} OMR`}</p>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button onClick={handlePaymentConfirmation} style={{ backgroundColor: '#dd3603' }}>Confirm Payment</Button>
                            <Button className="bg-danger" onClick={() => setSelectedCard(null)}>Cancel</Button>
                        </Modal.Footer>
                    </Modal>
                </div>
            )}
        </div>

    );
};

export default PaymentCom;
