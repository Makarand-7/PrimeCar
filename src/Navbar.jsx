import React from 'react'
import { NavLink } from 'react-router-dom' 

const Navbar = () => {
  return (
    <>
  
  <nav className="navbar navbar-expand-lg  bg-dark" >

        
          
<NavLink to="/" className='navbar-brand' ><img src="logo.png" className='img-fluid' alt="" /></NavLink>

   

  
<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
   <span className="navbar-toggler-icon" style={{color:'white',backgroundColor:'white'}} ></span>
</button>
<div className="collapse navbar-collapse" id="navbarSupportedContent">
<ul className="navbar-nav me-auto mb-2 mb-lg-0">


<li className="nav-item dropdown"><NavLink className="nav-link text-light fw-bold" to="/" >Home</NavLink></li>
<li className="nav-item"><NavLink to="/About" className="nav-link mx-3 text-light fw-bold" >About</NavLink></li>
<li className="nav-item"><NavLink to="/VehicleModel" className="nav-link mx-3 text-light fw-bold" >VehicleModel</NavLink></li>
<li className="nav-item"><NavLink to="/Testimonials" className="nav-link mx-3 text-light fw-bold" >Testimonials</NavLink></li>
<li className="nav-item"><NavLink to="/BookingForm" className="nav-link mx-3 text-light fw-bold" >Book A Car</NavLink></li>
<li className="nav-item"><NavLink to="/Contact" className="nav-link mx-3 text-light fw-bold" >Contact</NavLink></li>  

</ul>

</div>


 
  
</nav>  
   

    </>
  )
}

export default Navbar