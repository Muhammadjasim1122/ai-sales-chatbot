import React from 'react';
import SideNav from '../components/Nav';
// import BlogCom from '../components/BlogCom';
import BlogList from '../components/BlogList';

function Home() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <BlogList />
      </div>
    </div>
  );
}

export default Home;
