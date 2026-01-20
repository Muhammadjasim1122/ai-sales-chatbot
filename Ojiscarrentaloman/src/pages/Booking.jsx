import React from 'react';
import NavBar from "../components/Navbar";
import Footer from '../components/Footer';
import BookingCom from '../components/BookingCom';
import SocialIcons from '../components/SocialIcons';
// import NavLogo from '../components/NavLogo';
// import FloatingWhatsAppButton from '../components/FloatingWhatsAppButton';

function Booking() {

    return (
        <>
            {/* <FloatingWhatsAppButton /> */}
            <NavBar />
            {/* <NavLogo /> */}
            <BookingCom />
            <SocialIcons />
            <Footer />
        </>

    );
}

export default Booking;
