import React from 'react'
import { BsArrowRightShort } from 'react-icons/bs'
import { FaWifi } from 'react-icons/fa'
import { MdAirportShuttle, MdBathtub, MdKingBed, MdLocationOn } from 'react-icons/md'
import "./offer.scss"

import nairobi1 from "../Assets/nairobi1.jpg"

const Offers = [
    {
        id: 1,
        imgSrc:nairobi1,
        descTitle: 'Gotha City',
        location: 'Nairobi',
        price: 'ksh. 25000'
    },
    {
        id: 2,
        imgSrc:nairobi1,
        descTitle: 'Gotha City',
        location: 'Nairobi',
        price: 'ksh. 25000'
    },
    {
        id: 3,
        imgSrc:nairobi1,
        descTitle: 'Gotha City',
        location: 'Nairobi',
        price: 'ksh. 25000'
    },
    {
        id: 4,
        imgSrc:nairobi1,
        descTitle: 'Gotha City',
        location: 'Nairobi',
        price: 'ksh. 25000'
    },
]



const Offer = () => {
  return (
    <div>
        <section className='offer container section'>
            <div className='secContainer'>
                <div className='secIntro'>
                    <h2 className='secTitle'>
                        Special Offers
                    </h2>

                    <p>
                        Affordable rent and serene environments. Get the best value for money!!
                    </p>
                </div>

                <div className='mainContent grid'>
                    {
                        Offers.map(({
                            id, imgSrc, descTitle, location, price
                        })=>{
                            return(
                                <div className='singleOffer'>
                                    <div className='destImage'>
                                        <img src={imgSrc} alt={descTitle}/>
            
                                        <span className='discount'>
                                            30% Off
                                        </span>
                                    </div>
            
                                    <div className='offerBody'>
                                        <div className='price flex'>
                                            <h4>
                                                {price}
                                            </h4>
                                            <span className='status'>
                                                For Rent
                                            </span>
                                        </div>
            
                                        <div className='amenities flex'>
                                            <div className='singleAmenity flex'>
                                                <MdKingBed className='icon'/>
                                                <small>1 Bed</small>
                                            </div>
            
                                            <div className='singleAmenity flex'>
                                                <MdBathtub className='icon'/>
                                                <small>1 Bath</small>
                                            </div>
            
                                            <div className='singleAmenity flex'>
                                                <FaWifi className='icon'/>
                                                <small>Wi-Fi</small>
                                            </div>
            
                                            <div className='singleAmenity flex'>
                                                <MdAirportShuttle className='icon'/>
                                                <small>Shuttle</small>
                                            </div>
                                        </div>
            
                                        <div className='location flex'>
                                            <MdLocationOn className='icon'/>
                                            <small>00120 Wabera Street, {location}</small>
                                        </div>
            
                                        <button className='btn flex'>
                                            View Details
                                            <BsArrowRightShort className='icon'/>
                                        </button>
                                    </div>
                                </div>
                            )
                        })
                    }
                   
                </div>
            </div>
        </section>
    </div>
  )
}

export default Offer
