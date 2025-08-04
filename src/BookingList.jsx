import React from 'react';


const BookingList = ({ bookings }) => {
  return (
    <div className="table-container">
      <h2 className="text-center mb-4">Booking Details</h2>
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>ID Proof</th>
            <th>Pickup Time</th>
            <th>Pickup Location</th>
            <th>Car</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, idx) => (
            <tr key={idx}>
              <td>{booking.name}</td>
              <td>{booking.contact}</td>
              <td>{booking.idProof}</td>
              <td>{booking.pickupTime}</td>
              <td>{booking.pickupLocation}</td>
              <td>{booking.car}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingList;
