import React from 'react';
import SideNav from '../components/Nav';
import VehicleCom from '../components/VehicleCom';

function Vehicles() {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-grow-1">
        <VehicleCom />
      </div>
    </div>
  );
}

export default Vehicles;
