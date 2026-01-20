import React from 'react';
import SideNav from '../components/Nav';
import HomeCom from '../components/HomeCom';

function Home() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <HomeCom />
      </div>
    </div>
  );
}

export default Home;
