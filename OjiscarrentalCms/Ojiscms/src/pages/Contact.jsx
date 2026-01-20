// import React from 'react';
import SideNav from '../components/Nav';
import ContactCom from '../components/ContactCom';

function Home() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <ContactCom />
      </div>
    </div>
  );
}

export default Home;

