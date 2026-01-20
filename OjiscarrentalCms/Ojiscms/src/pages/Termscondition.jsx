import React from 'react';
import SideNav from '../components/Nav';
// import BlogCom from '../components/BlogCom';
import BlogList from '../components/BlogList';
import Termsconditoncomp from '../components/Termsconditoncomp';

function Termscondition() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        {/* <BlogList /> */}
        <Termsconditoncomp/>
      </div>
    </div>
  );
}

export default Termscondition;
