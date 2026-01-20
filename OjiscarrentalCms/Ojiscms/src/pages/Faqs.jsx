import React from 'react';
import SideNav from '../components/Nav';
// import BlogCom from '../components/BlogCom';
import FaqsCom from '../components/FaqsCom';

function Faqs() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <FaqsCom />
      </div>
    </div>
  );
}

export default Faqs;
