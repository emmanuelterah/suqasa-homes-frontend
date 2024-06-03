import React from 'react'
import "./home.scss";

function Home() {
  return (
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
              <div className='locationDiv'>
                  <label htmlFor='location'>
                    Location
                  </label>

                  <input type="text" placeholder='Dream Location'>
                  </input> 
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
  )
}

export default Home