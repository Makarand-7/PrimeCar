import React from 'react'

import Footer from './Footer'

const Contact = () => {
  return (
    <>



  <div className="container-fluid">
    <div className="row">
      <div className="col-md-12">
      <iframe src="https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d121143.9801278242!2d73.75429916272535!3d18.404254049092287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d18.3371106!2d73.8377786!4m5!1s0x3bc2956972057671%3A0x187032bde0aaa25e!2sG93%20Self%20Drive%20Car%20Rental%20Services%20Pune%2C%20Turf%20tiara%20Society%20front%20of%20relax%20hotel%20Sinhgad%20campus%20vadgaon%20b.%20K%2C%20Pune%2C%20Maharashtra%20411041!3m2!1d18.4647909!2d73.8333981!5e0!3m2!1sen!2sin!4v1743275502934!5m2!1sen!2sin" height="500px" width="100%"  style={{border:'0'}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      
      </div>
    </div>
  </div>

  <div className="container-fluid" style={{marginTop:'150px'}}>
    <div className="row">
      <div className="col-md-6">
        <h1 className='fw-bold'>Need additional information?</h1>
        <p className='text-secondary p-4'>A multifaceted professional skilled in multiple fields of research,
           development as well as a learning specialist. Over 15 years of experience.</p>
           <p className='fw-bold' style={{color:'#FF4C31'}}><span><i className="bi bi-telephone-fill  text-dark mx-3"style={{fontSize:'20px'}}></i></span>(562) 498-4600</p>
           <p className='fw-bold' style={{color:'#FF4C31'}}><span><i  className="bi bi-envelope-at-fill  text-dark mx-3"style={{fontSize:'20px'}}></i></span>XYZ@gmail.com</p>
           <p className='fw-bold' style={{color:'#FF4C31'}}><span><i  className="bi bi-house-door-fill  text-dark mx-3"style={{fontSize:'20px'}}></i></span>Level 1, 121 King Street Melbourne, 3000, Australia</p>


      </div>
      <div className="col-md-6">
       <form action="">
       <label className='form-label fw-bold fs-6' style={{color:'black'}}>Full Name<span style={{color:'#FF4C31'}}>*</span></label><br/>
        <input type="text" required className='form-cantrol pt-3 pb-3' style={{width:'100%'}} placeholder='Enter Your Name' />

        <label className='mt-3 form-label fw-bold fs-6' style={{color:'black'}}>Enter Your E-mail<span style={{color:'#FF4C31'}}>*</span></label><br/>
        <input type="email" required className='form-cantrol pt-3 pb-3' style={{width:'100%'}} placeholder='xyz@gmail.com' />
        
        <label className='form-label mt-3 fw-bold fs-6' style={{color:'black'}}>Text About It<span style={{color:'#FF4C31'}}>*</span></label><br/>
        <textarea name="" id="" placeholder='write here' style={{height:'150px',width:'100%'}} ></textarea>

        <button type='submit' className='btn px-5 mt-3' style={{backgroundColor:'#FF4C31'}}><i class="bi bi-send-check-fill fs-5 text-light"></i><p className='fw-bold text-light'>Send Message</p></button>
       </form>

        
      </div>
    </div>
  </div>

    <Footer/>
    </>
  )
}

export default Contact