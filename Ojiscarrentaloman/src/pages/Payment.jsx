import React from 'react';
import NavBar from "../components/Navbar";
import Footer from '../components/Footer';
import SocialIcons from '../components/SocialIcons';
import PaymentCom from '../components/PaymentCom';
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";


// const stripePromise = loadStripe("pk_test_51O57IAApPMFaFpwWl4uzVqgcoCpEPqAvgSKDVEhfQcfiuI2ixLzjzhh8W90wB2ywhU0BJEziNTQOYDPxAU6v6yWf00T5rejvGG");
// const stripePromise = loadStripe("pk_live_51QlqpgE9hWEQ3Bd89Qq6swAe6PNdViE5FnonI4UmjAPbNTzxzjy40T6ojgCodD0SSmMj0o84cgwfEsDSXwt3iK3100Ry3e90oO");
const stripePromise = loadStripe("pk_test_51O57IAApPMFaFpwWl4uzVqgcoCpEPqAvgSKDVEhfQcfiuI2ixLzjzhh8W90wB2ywhU0BJEziNTQOYDPxAU6v6yWf00T5rejvGG");

function Payment() {
    return (
        <>
            <NavBar />
            <Elements stripe={stripePromise}>
                <PaymentCom />
            </Elements>
            <SocialIcons />
            <Footer />
        </>

    );
}

export default Payment;
