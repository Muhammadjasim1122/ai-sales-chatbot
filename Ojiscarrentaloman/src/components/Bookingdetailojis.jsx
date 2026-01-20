// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import API_BASE_URL from "../config";

// import NavBar from "../components/Navbar";
// import Footer from "../components/Footer";




// const Bookingdetailojis = () => {
//   const [bookings, setBookings] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const navigate = useNavigate();
//   const currentUserId = localStorage.getItem("userID");

//   useEffect(() => {
//     if (!currentUserId) {
//       console.error("No user ID found in localStorage");
//       setIsLoading(false);
//       return;
//     }

//     // const url = `https://www.appicfleet.com/appiccar-apis-sima/get-bookings.php?userID=${currentUserId}`;
//         // const url = `https://www.appicfleet.com/appiccar-apis-sima/get-bookings.php?userID=${currentUserId}`;
//         const url = `https://www.appicfleet.com/appiccar-apis-ojis/get-bookings.php?userID=${currentUserId}`;
//         // const url = `${API_BASE_URL}/get-bookings.php?userID=${currentUserId}`;

//     // ${API_BASE_URL}get-available-vehicles.php
//     console.log("Fetching from:", url);

//     fetch(url)
//       .then((response) => response.json())
//       .then((data) => {
//         console.log('bookingdetail===', data);
//         if (data.issuccess && Array.isArray(data.data)) {
//           const sortedBookings = data.data.sort(
//             (a, b) => new Date(b.startDate || b.booking_date) - new Date(a.startDate || a.booking_date)
//           );
//           setBookings(sortedBookings);
//         }
//         setIsLoading(false);
//       })
//       .catch((error) => {
//         console.error('Error fetching booking data:', error);
//         setIsLoading(false);
//       });
//   }, [currentUserId]);

//   if (isLoading) {
//     return <div className="container py-4 mt-5 text-center">Loading booking details...</div>;
//   }

//   if (!bookings.length) {
//     return (
//       <div className="container py-4 mt-5 text-center">
//         <div className="alert alert-info" style={{ maxWidth: '800px', margin: '0 auto' }}>
//           No bookings found for this user.
//         </div>
//         <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
//           Back to Home
//         </button>
//       </div>
//     );
//   }

//   return (
//     <>
//       <NavBar />

//     <div className="container py-4 mt-5">
//       {bookings.map((booking, index) => (
//         <div key={index} className="card shadow mb-4 mx-auto" style={{ maxWidth: '800px' }}>
//           <img
//             src={booking.typethumbnail || booking.vehicle_image}
//             className="card-img-top"
//             alt={booking.vehicle_name}
//             style={{ objectFit: 'contain', height: '200px', marginTop: '30px' }}
//           />
//           <div className="card-body text-center">
//             <h5 className="card-title text-danger">{booking.vehicle_name}</h5>
//             <hr />
//             <div className="row text-start mb-3">
//               <div className="col-md-6">
//                 <h6 className="text-muted">Delivery</h6>
//                 <p className="mb-1">{booking.pickupaddress || booking.pickup_address || 'self collection'}</p>
//                 <p className="text-muted small">
//                   {booking.startDate || booking.pickup_date} at {booking.startTime || booking.pickup_time || ''}
//                 </p>
//               </div>
//               <div className="col-md-6">
//                 <h6 className="text-muted">Collect</h6>
//                 <p className="mb-1">{booking.returnaddress || booking.dropoff_address || 'self delivery'}</p>
//                 <p className="text-muted small">
//                   {booking.endDate || booking.dropoff_date} at {booking.endTime || booking.dropoff_time || ''}
//                 </p>
//               </div>
//             </div>
//             <hr />
//             <div className="text-start">
//               <h6 className="text-muted">Summary</h6>
//               <p className="mb-1"><strong>Booking ID:</strong> {booking.bookingID || booking.booking_id}</p>
//               <p className="mb-1"><strong>Daily Rent:</strong> AED {booking.dailyrent || booking.daily_rent}</p>
//               <p className="mb-1"><strong>No of Days:</strong> {booking.days || booking.no_of_days}</p>
//               <p className="mb-0"><strong>Total Rent:</strong> AED {booking.rent || booking.total_rent}</p>
//             </div>
//             <div className="mt-4">
//               <button
//                 className="btn btn-outline-secondary"
//                 onClick={() => navigate('/')}
//               >
//                 Back to Home
//               </button>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//               <Footer />
        

//     </>
//   );
// };

// export default Bookingdetailojis;







import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from "../config";

import NavBar from "../components/Navbar";
import Footer from "../components/Footer";

const Bookingdetailojis = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const currentUserId = localStorage.getItem("userID");

  useEffect(() => {
    if (!currentUserId) {
      console.error("No user ID found in localStorage");
      setIsLoading(false);
      return;
    }

    const url = `https://www.appicfleet.com/appiccar-apis-ojis/get-bookings.php?userID=${currentUserId}`;
    console.log("Fetching from:", url);

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log('bookingdetail===', data);
        if (data.issuccess && Array.isArray(data.data)) {
          const sortedBookings = data.data.sort(
            (a, b) => new Date(b.startDate || b.booking_date) - new Date(a.startDate || a.booking_date)
          );
          setBookings(sortedBookings);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching booking data:', error);
        setIsLoading(false);
      });
  }, [currentUserId]);

  if (isLoading) {
    return <div className="container py-4 mt-5 text-center">Loading booking details...</div>;
  }

  if (!bookings.length) {
    return (
      <div className="container py-4 mt-5 text-center">
        <div className="alert alert-info" style={{ maxWidth: '800px', margin: '0 auto' }}>
          No bookings found for this user.
        </div>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <>
      <NavBar />

      <div className="container py-4 mt-5">
        {bookings.map((booking, index) => (
          <div key={index} className="card shadow mb-4 mx-auto" style={{ maxWidth: '800px', borderRadius: '10px' }}>
            
            {/* ✅ FIX: Use vehicle_img for car image */}
            <img
              src={booking.vehicle_img}
              className="card-img-top"
              alt={booking.vehicle_name || 'Car'}
              style={{ objectFit: 'cover', height: '220px', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}
              onError={(e) => (e.target.style.display = 'none')} // hides broken images
            />

            <div className="card-body text-center">
              <h5 className="card-title text-danger">{booking.vehicle_name}</h5>
              <p className="text-muted small mb-3">Booking ID: {booking.bookingID}</p>
              <hr />

              {/* Pickup / Return Info */}
              <div className="row text-start mb-3">
                <div className="col-md-6">
                  <h6 className="text-muted">Pickup</h6>
                  <p className="mb-1">{booking.pickupaddress || 'Self Pickup'}</p>
                  <p className="text-muted small">
                    {booking.startDate} at {booking.startTime}
                  </p>
                </div>
                <div className="col-md-6">
                  <h6 className="text-muted">Return</h6>
                  <p className="mb-1">{booking.returnaddress || 'Self Return'}</p>
                  <p className="text-muted small">
                    {booking.endDate} at {booking.endTime}
                  </p>
                </div>
              </div>

              <hr />

              {/* Summary */}
              <div className="text-start">
                <h6 className="text-muted">Summary</h6>
                <p className="mb-1"><strong>Daily Rent:</strong> AED {booking.dailyrent}</p>
                <p className="mb-1"><strong>VAT (5%):</strong> AED {booking.vat}</p>
                <p className="mb-1"><strong>Total (Incl. VAT):</strong> AED {booking.rent}</p>
                <p className="mb-1"><strong>Booking Type:</strong> {booking.type}</p>
              </div>

              {/* Optional Document Links */}
              <hr />
              <div className="text-start">
                <h6 className="text-muted">Documents</h6>
                <ul className="list-unstyled small">
                  {booking.esign && (
                    <li>🖋️ <a href={booking.esign} target="_blank" rel="noreferrer">E-Signature</a></li>
                  )}
                  {booking.licenseimgfront && (
                    <li>🚗 <a href={booking.licenseimgfront} target="_blank" rel="noreferrer">License (Front)</a></li>
                  )}
                  {booking.licenseimgback && (
                    <li>🚘 <a href={booking.licenseimgback} target="_blank" rel="noreferrer">License (Back)</a></li>
                  )}
                  {booking.passportimgfront && (
                    <li>🛂 <a href={booking.passportimgfront} target="_blank" rel="noreferrer">Passport (Front)</a></li>
                  )}
                  {booking.passportimgback && (
                    <li>🛫 <a href={booking.passportimgback} target="_blank" rel="noreferrer">Passport (Back)</a></li>
                  )}
                </ul>
              </div>

              {/* Back Button */}
              <div className="mt-4 text-center">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => navigate('/')}
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
};

export default Bookingdetailojis;
