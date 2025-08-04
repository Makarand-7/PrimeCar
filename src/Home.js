import React from 'react'
import Footer from './Footer'

const Home = () => {
  return (
    <>
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-12 main-hero align-items-center d-flex" style={{height:'650px'}}>
            <div className="hero-sec mt-5 ms-3 align-items-center">
            <h3 className='fw-bold text-light'>Plan your trip now</h3>
              <h2 className='fw-bold text-light'>Save <span className='text-warning'>big</span> with our car rental</h2>
              <p className='text-light'>To contribute to positive change and achieve our sustainability goals with many extraordinary</p>
             
            <button className="button book-ride  mx-3">Book Ride</button>
           <button className="button learn-more  mx-3">Subscribe</button>
            </div>

        </div>




      </div>
    </div>

  
 


    <div className="container-fluid mt-5">
      <div className="row">
        <h5 className='text-center fw-bold fs-4'>Plan your trip now</h5>
        <h1 className='text-center fw-bold'>Quick & easy car rental</h1>
        <div className="col-lg-4 text-center">
            <img src="c-1.png" className='img-fluid' alt="" />
            <h3>Select Car</h3>
            <p className='fw-bold text-secondary ps-5 pe-5'>To contribute to positive changes and achive our stability goals with many extrordinary</p>
        </div>

        <div className="col-lg-4 text-center">
            <img src="c-2.png" className='img-fluid' alt="" />
            <h3>Contatct Operator</h3>
            <p className='fw-bold text-secondary ps-5 pe-5'>To contribute to positive changes and achive our stability goals with many extrordinary</p>

        </div>

        <div className="col-lg-4 text-center">
            <img src="c-3.png" className='img-fluid' alt="" />
            <h3>Let's Drive</h3>
            <p className='fw-bold text-secondary ps-5 pe-5'>To contribute to positive changes and achive our stability goals with many extrordinary</p>
        </div>

      </div>
    </div>


    {/* ..........Why choose us.......... */}

    <div className="container" style={{marginTop:'200px'}}>
      <div className="row">
        <div className="col-md-6">
          <h5 className='text-uppercase'>Why Choose Us</h5>
            <h2 className='fw-bold'>Best valued deals you will ever find</h2>
            <p className='fw-bold text-secondary fs-5 p-3'>Thrown shy denote ten ladies though ask saw. Or by to he going think order event music. 
              Incommode so intention defective at convinced. Led income months itself and houses you.</p>
              <button className='btn-submit '>Find Deals</button>
        </div>
        <div className="col-md-6 mt-5">
          <div className="row">
            <div className="col-md-12 d-flex">
              <img src="d-1.png" className='img-fluid' alt="" />
              <h4 className='mx-2'>Cross Country Drive</h4>
              <p className='text-secondary mx-2'>Speedily say has suitable disposal add boy. On forth doubt miles of child. 
                Exercise joy man children rejoiced</p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12 d-flex">
              <img src="d-2.png" className='img-fluid' alt="" />
              <h4 className='mx-2'>All inclusive pricing</h4>
              <p className='text-secondary mx-2'>Yet uncommonly his ten who diminution astonished. 
                Demesne new manners savings staying had,</p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12 d-flex">
              <img src="d-2.png" className='img-fluid' alt="" />
              <h4 className='mx-2'>No hidden charges</h4>
              <p className='text-secondary mx-2'>Under folly balls death own point now men. 
                Match way these she avoid see. She whose drift their fat off,</p>
            </div>
          </div>

        </div>
      </div>

    </div>

    

    {/* .................................. */}


    {/* ...................Review.................. */}
    <div className="container text-center" style={{marginTop:'150px'}}>
      <div className="row">
        <div className="col-md-12">
          <p className='fs-3 fw-bold'>Reviewed by People</p>
          <h1 className='fw-bold'>Clients' Testimonials</h1>
          <p className='text-secondary fw-bold p-5'>Certain but she but shyness why cottage. Guy the put instrument sir entreaties affronting. 
            Pretended exquisite see cordially the you. Weeks quiet do vexed.</p>

        </div>
      </div>
    </div>
    {/* ...................Review.................. */}

    {/* .............................Footer......................... */}
    <Footer/>
    {/* .............................Footer......................... */}
    </>
  )
}

export default Home