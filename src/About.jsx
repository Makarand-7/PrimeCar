import React from 'react'
import Footer from './Footer'

const About = () => {
  return (
    <>
    <div className="container about-bgk" style={{height:'350px'}}>
      <div className="row">
        <div className="col-md-12 d-flex align-items-center justify-content-center">
          <div className="box-1 d-flex align-items-center justify-content-center">
          <div className="about-sec text-center" >
                <h1 className='fw-bold text-light'>About<span className='fw-bold' style={{color:'#E65F00'}}>GearShift</span></h1>
                <p className='text-light pt-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed aliquam justo nec ligula eleifend efficitur.</p>
          </div>
          </div>
        </div>
      </div>
    </div>


    <div className="container" style={{marginTop:'150px'}}>
      <div className="row">
        <div className="col-md-6">
          <h1>Our Journey</h1>
          <p className='text-secondary fw-bold pt-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt 
            ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco 
            laboris nisi ut aliquip ex ea commodo consequat.</p>

            <h1 className='mt-5'>Our Mission</h1>
            <p className='text-secondary fw-bold pt-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt 
            ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco 
            laboris nisi ut aliquip ex ea commodo consequat.</p>  


        </div>
        <div className="col-md-6">
          <img src="about.png" className='img-fluid' alt="" />
        </div>
      </div>
    </div>


    <div className="container" style={{marginTop:'150px'}}>
          <div className="row bg-light">
            <div className="col-md-3 text-center pt-3 pb-3">
              <h1 className='fw-bold' style={{color:'#FF7326'}}>10+</h1>
              <p className='fw-bold fs-5'>Years of Experience</p>
              <p className='text-secondary fw-bold pt-2'>Lorem ipsum dolor sit amet, consectetur adipiscing</p>
            </div>
            <div className="col-md-3 text-center pt-3 pb-3">
            <h1 className='fw-bold' style={{color:'#FF7326'}}>1000+</h1>
              <p className='fw-bold fs-5'>Happy Clients</p>
              <p className='text-secondary fw-bold pt-2'>Lorem ipsum dolor sit amet, consectetur adipiscing</p>
            </div>
            <div className="col-md-3 text-center pt-3 pb-3">
            <h1 className='fw-bold' style={{color:'#FF7326'}}>200+</h1>
              <p className='fw-bold fs-5'>Vehicles</p>
              <p className='text-secondary fw-bold pt-2'>Lorem ipsum dolor sit amet, consectetur adipiscing</p>
            </div>
            <div className="col-md-3 text-center pt-3 pb-3">
            <h1 className='fw-bold' style={{color:'#FF7326'}}>10+</h1>
              <p className='fw-bold fs-5'>Locations</p>
              <p className='text-secondary fw-bold pt-2'>Lorem ipsum dolor sit amet, consectetur adipiscing</p>
            </div>
          </div>
    </div>


    <div className="container" style={{marginTop:'150px'}}>
      <div className="row">
        <div className="col-md-6">
          <img src="founder.png" className='img-fluid' alt="" />
        </div>
        <div className="col-md-6 text-center">
          <h1 className='mt-5'>Meet Our Founder</h1>
          <p className='text-secondary fw-bold pt-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
             aliquip ex ea commodo consequat.</p>


             <h1 className='mt-5 pt-5'>Leadership & Expertise</h1>
             <p className='text-secondary fw-bold pt-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
             aliquip ex ea commodo consequat.</p>
        </div>
      </div>
    </div>

    <Footer/>
    </>
  )
}

export default About  