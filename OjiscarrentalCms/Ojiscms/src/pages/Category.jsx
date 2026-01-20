import React from 'react';
import SideNav from '../components/Nav';
// import BlogCom from '../components/BlogCom';
import CategoryCom from '../components/CategoryCom';

function Category() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <CategoryCom />
      </div>
    </div>
  );
}

export default Category;
