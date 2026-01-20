import React from 'react';
import SideNav from '../components/Nav';
// import BlogCom from '../components/BlogCom';
import BannerCom from '../components/BannerCom';

function Banner() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <BannerCom />
      </div>
    </div>
  );
}

export default Banner;
