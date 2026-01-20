import React from 'react';
import SideNav from '../components/Nav';
// import BlogCom from '../components/BlogCom';
import PaymentCom from '../components/PaymentCom';

function Payment() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <PaymentCom />
      </div>
    </div>
  );
}

export default Payment;
