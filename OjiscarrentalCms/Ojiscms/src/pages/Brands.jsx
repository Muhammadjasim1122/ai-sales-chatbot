import React from 'react';
import SideNav from '../components/Nav';
// import BlogCom from '../components/BlogCom';
import BrandsCom from '../components/BrandsCom';

function Brands() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <BrandsCom />
      </div>
    </div>
  );
}

export default Brands;
