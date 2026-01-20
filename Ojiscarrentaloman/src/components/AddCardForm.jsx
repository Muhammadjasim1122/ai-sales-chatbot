import React, { useState } from "react";

const AddCardForm = ({ userID }) => {
    const [name, setName] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [dateYear, setDateYear] = useState("");
    const [cvc, setCvc] = useState("");
    const [type, setType] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [formError, setFormError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!name || !cardNumber || !dateYear || !cvc) {
            setFormError("All fields are required.");
            return;
        }

        setIsProcessing(true);
        setFormError("");

        try {
            const formData = new FormData();
            formData.append("userID", userID);
            formData.append("name", name);
            formData.append("number", cardNumber);
            formData.append("dateyear", dateYear);
            formData.append("cvc", cvc);
            formData.append("type", type);
            const response = await fetch("https://www.appicfleet.com/appiccar-apis-ojis/save-card.php", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (data.issuccess) {
                alert("Card added successfully!");
                setIsProcessing(false);
                window.location.reload();
            } else {
                setFormError(data.message || "Error adding card.");
                setIsProcessing(false);
            }
        } catch (error) {
            setFormError("Error adding card.");
            setIsProcessing(false);
        }
    };

    return (
        <div className="add-card-form">
            <h3>Add a Payment Card</h3>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name on Card</label><br></br>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Name"
                    />
                </div>
                <div>
                    <label>Card Number</label><br></br>
                    <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                        placeholder="Card Number"
                        maxLength={16}

                    />
                </div>
                <div>
                    <label>Expiration Year</label><br></br>
                    <input
                        type="text"
                        value={dateYear}
                        onChange={(e) => setDateYear(e.target.value)}
                        required
                        placeholder="expMonth/expYea"
                    />
                </div>
                <div>
                    <label>CVC</label><br></br>
                    <input
                        type="text"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        required
                        placeholder="CVC"
                    />
                </div>
                <div>
                    <label>Card Type</label><br></br>
                    <input
                        type="text"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        placeholder="Type"
                    />
                </div>
                <div>
                    {formError && <p style={{ color: "red" }}>{formError}</p>}
                </div>
                <button type="submit" disabled={isProcessing} style={{ backgroundColor: '#dd3603' }}>
                    {isProcessing ? "Processing..." : "Add Card"}
                </button>
            </form>
        </div>
    );
};

export default AddCardForm;
