import React from 'react'
import "./home.scss";
import Recommendation from './Recommendation';
import Offer from './Offer';
import "../App.css"
import Navbar from './Navbar';
import Footer from './Footer';


function Home() {


  return (
    <div>
        <Navbar/>
        <section className='home'>
          <div className="secContainer container">
              <div className='homeText'>
                  <h1 className='title'>
                      Find your next dream home
                  </h1>

                  <p className='subTitle'>
                  Discover your dream home with us! We simplify the process. Whether it’s a cozy condo or a spacious family home, we’re here to guide you every step of the way.
                  </p>

                  <button className='btn'>
                    <a href='#'>Explore Now</a>
                  </button>
              </div>

              <div className='homeCard grid'>

                  <div className='propertyTypeDiv'>
                      <label htmlFor='propertyType'>
                          Property Type
                      </label>

                      <select id='propertyType' name='propertyType'>
                          <option value='house'>House</option>
                          <option value='apartment'>Apartment</option>
                          <option value='villa'>Villa</option>
                          <option value='condo'>Condo</option>
                          
                      </select>
                  </div>


                  <div className='locationDiv'>
                      <label htmlFor='location'>
                        Location
                      </label>

                      <input type="text" placeholder='Dream Location'>
                      </input> 
                  </div>

                  <div className='bedroomsDiv'>
                      <label htmlFor='bedrooms'>
                          Bedrooms
                      </label>
                      <select id='bedrooms' className='bedrooms'>
                          <option value='1'>1 Bedroom</option>
                          <option value='2'>2 Bedrooms</option>
                          <option value='3'>3 Bedrooms</option>
                          <option value='4'>4 Bedrooms</option>
                          <option value='5'>5 Bedrooms</option>
                          {/* {Add more options as needed } */}
                      </select>
                  </div>

                  <div className='distDiv'>
                      <label htmlFor='distance'>
                        Distance
                      </label>

                      <input type="text" placeholder='11/Meters'>
                      </input> 
                  </div>

                  <div className='priceDiv'>
                      <label htmlFor='price'>
                        Price
                      </label>

                      <input type="text" placeholder='ksh. 15000 - ksh. 500000'>
                      </input> 
                  </div>

                  <button className='btn'>
                    Search
                  </button>
                  
                  
              </div>
              
          </div>           
        </section>
        
        <div>
          <Recommendation/>
          <Offer/>
          <Footer/>
        </div>
    </div>
    
  )
}

export default Home