import React, { useEffect, useState } from 'react';
import axios from 'axios';

const VehicleModel = () => {
  const [cars, setCars] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    axios.get('http://localhost:3000/cars')
      .then(response => setCars(response.data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const handleBook = () => {
    alert('Booking Successful');
  };

  const filteredCars = filter === 'all'
    ? cars
    : cars.filter(car => car.type === filter);

  const getBadgeColor = (type) => {
    switch (type) {
      case 'electric': return 'success';
      case 'petrol': return 'danger';
      case 'diesel': return 'info';
      default: return 'secondary';
    }
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Car Booking</h1>
      <div className="text-center mb-5">
        <button className="btn btn-success mx-2" onClick={() => setFilter('electric')}>Electric Cars</button>
        <button className="btn btn-danger mx-2" onClick={() => setFilter('petrol')}>Petrol Cars</button>
        <button className="btn btn-info mx-2" onClick={() => setFilter('diesel')}>Diesel Cars</button>
        <button className="btn btn-warning mx-2" onClick={() => setFilter('all')}>All Cars</button>
      </div>

      <div className="row">
        {filteredCars.map(car => (
          <div key={car.id} className="col-sm-12 col-md-6 col-lg-4 mb-4">
            <div
              className="card h-100 shadow-lg border-0 hover-effect"
              style={{
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                borderRadius: '15px'
              }}
            >
              <img
                src={car.image}
                className="card-img-top rounded-top"
                alt={car.name}
                style={{
                  height: '200px',
                  objectFit: 'cover',
                  borderTopLeftRadius: '15px',
                  borderTopRightRadius: '15px'
                }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">
                  <span className="fw-bold">{car.name}</span>
                  <span className={`badge bg-${getBadgeColor(car.type)} ms-2 text-capitalize`}>{car.type}</span>
                </h5>
                <p className="card-text text-muted mb-2">Price: <strong>{car.price}</strong></p>
                <button
                  className="btn btn-outline-primary mt-auto"
                  onClick={handleBook}
                >
                  🚗 Book Car
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

     
    </div>
  );
};

export default VehicleModel;
