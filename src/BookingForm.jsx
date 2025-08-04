// components/BookingForm.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const BookingForm = ({ setBookings }) => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    idProof: '',
    pickupTime: '',
    pickupLocation: '',
    car: '',
  });

  const [validated, setValidated] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0].name : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    alert('Booking Successful!');
    setBookings(prev => [...prev, formData]);
    navigate('/bookings');
  };

  return (
    <div className="form-container">
      <form className="needs-validation" noValidate validated={validated.toString()} onSubmit={handleSubmit}>
        <h2 className="text-center mb-4">Car Booking Form</h2>

        <div className="mb-3">
          <label className="form-label">Customer Name</label>
          <input type="text" className="form-control" name="name" required onChange={handleChange} />
          <div className="invalid-feedback">Please enter customer name.</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Customer Contact Number</label>
          <input type="tel" className="form-control" name="contact" pattern="[0-9]{10}" required onChange={handleChange} />
          <div className="invalid-feedback">Please enter a valid 10-digit contact number.</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Customer ID Proof</label>
          <input type="file" className="form-control" name="idProof" required onChange={handleChange} />
          <div className="invalid-feedback">Please upload ID proof.</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Pickup Time</label>
          <input type="time" className="form-control" name="pickupTime" required onChange={handleChange} />
          <div className="invalid-feedback">Please select pickup time.</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Pickup Location</label>
          <input type="text" className="form-control" name="pickupLocation" required onChange={handleChange} />
          <div className="invalid-feedback">Please enter pickup location.</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Select Car</label>
          <select className="form-select" name="car" required onChange={handleChange}>
            <option value="">Choose...</option>
            <option value="Toyota">Toyota</option>
            <option value="Honda">Honda City</option>
            <option value="Ford">Nexon</option>
            <option value="Ford">Nissan</option>
            <option value="Ford">BMW</option>
            <option value="Ford">Scorpio</option>
            <option value="Ford">Swift</option>
            <option value="Ford">Seltos</option>
            <option value="Ford">Toyota</option>
            <option value="Ford">Hyundai</option>
            <option value="Ford">Tesla</option>
          </select>
          <div className="invalid-feedback">Please select a car.</div>
        </div>

        <button type="submit" className="btn submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default BookingForm;
