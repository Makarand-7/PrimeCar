import React , { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Navbar from './Navbar';
import Contact from './Contact';
import VehicleModel from './VehicleModel';
import Testimonials from './Testimonials';
import BookingForm from './BookingForm';
import About from './About';
import BookingList from './BookingList';




const App = () => {

  const [bookings, setBookings] = useState([]);

  return (
    <>
      <Router>
          <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/About' element={<About/>} />
          <Route path='/VehicleModel' element={<VehicleModel/>} />
          <Route path='/Testimonials' element={<Testimonials/>} />

          <Route path='/Contact' element={<Contact/>} />
          <Route path="/BookingForm" element={<BookingForm setBookings={setBookings} />} />
          <Route path="/bookings" element={<BookingList bookings={bookings} />} />
        </Routes>
      </Router>
    </>
  )
}

export default App