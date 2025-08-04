import React from 'react'
import { NavLink } from 'react-router-dom'
const Footer = () => {
  return (
  <>
  <footer className="bg-dark text-white pt-4 pb-3 mt-5">
    <div className="container">
        <div className="row">
            
            <div className="col-md-6 d-flex justify-content-start align-items-center">
                <NavLink to="" className="text-white me-4 fs-4">
                <i className="bi bi-facebook"></i>
                </NavLink>
                <NavLink to="https://www.instagram.com/" className="text-white me-4 fs-4">
                <i className="bi bi-instagram"></i>
                </NavLink>
                <NavLink to="" className="text-white me-4 fs-4">
                <i className="bi bi-twitter-x"></i>
                </NavLink>
                <NavLink to="" className="text-white fs-4">
                <i className="bi bi-whatsapp"></i>
                </NavLink>
            </div>

            
            <div className="col-md-6">
                <form action="#" method="POST">
                    <div className="input-group">
                        <input type="text" className="form-control" placeholder="Your feedback" required/>
                        <button className="btn btn-primary" type="submit">Submit</button>
                    </div>
                </form>
            </div>
        </div>

        
        <div className="row mt-3">
            <div className="col-12 text-center">
                <hr className="text-white"/>
                <p>&copy; 2025 Your Company. All rights reserved.</p>
            </div>
        </div>
    </div>
</footer>
  </>
  )
}

export default Footer