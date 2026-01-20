import React from 'react';
import FairComponent from '../components/FairComponent';
import NavBar from "../components/Navbar";
// import NavLogo from '../components/NavLogo';
// import FloatingWhatsAppButton from '../components/FloatingWhatsAppButton';
import SocialIcons from '../components/SocialIcons';
import Footer from '../components/Footer';

function Fair() {

    return (
        <>
            {/* <FloatingWhatsAppButton /> */}
            <NavBar />
            {/* <NavLogo /> */}
            <FairComponent />
            <SocialIcons />
            <Footer />
        </>

    );
}

export default Fair;