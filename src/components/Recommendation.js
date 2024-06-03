import React from 'react'
import { BsArrowLeftShort, BsArrowRightShort, BsDot } from 'react-icons/bs'
import "./recommendation.scss"
import nairobi1 from "../Assets/nairobi1.jpg"


const Data = [
    {
        id: 1,
        imgSrc: nairobi1,
        destTitle: 'Machu Ndichu',
        location: 'Nakuru',
        grade: 'Serene Environment',
    },
    {
        id: 2,
        imgSrc: nairobi1,
        destTitle: 'Machu Ndichu',
        location: 'Nakuru',
        grade: 'Serene Environment',
    },
    {
        id: 3,
        imgSrc: nairobi1,
        destTitle: 'Machu Ndichu',
        location: 'Nakuru',
        grade: 'Serene Environment',
    },
    {
        id: 4,
        imgSrc: nairobi1,
        destTitle: 'Machu Ndichu',
        location: 'Nakuru',
        grade: 'Serene Environment',
    },
    {
        id: 5,
        imgSrc: nairobi1,
        destTitle: 'Machu Ndichu',
        location: 'Nakuru',
        grade: 'Serene Environment',
    }
]

const Recommendation = () => {
  return (
    <section className='popular section container'>
        <div className='secContainer'>

            <div className='secHeader flex'>
                <div className='textDiv'>
                    <h2 className='secTitle'>
                        Best Recommendation
                    </h2>

                    <p>
                    Start your journey to finding the perfect home today with expert advice and personalized service.
                    </p>
                </div>

                <div className='iconsDiv flex'>
                    <BsArrowLeftShort className='icon leftIcon'/>
                    <BsArrowRightShort className='icon'/>
                </div>
            </div>

            <div className='mainContent grid'>
                {Data.map(({id, imgSrc, descTitle, location, grade})=>{
                    return(
                        <div className='singleDestination'>
                            <div className='destImage'>
                                <img src={imgSrc} alt="title"/>
                                <div className='overlayInfo'>
                                    <h3>{descTitle}</h3>
                                    <p>
                                        {Location}
                                    </p>
                                    <BsArrowRightShort className='icon'/>
                                </div>
                            </div>

                            <div className='destFooter'>
                            <div className='number'>                                
                                0{id}
                            </div> 

                            <div className='destText flex'>
                                    <h6>
                                        {location}
                                    </h6>
                                    <span className='flex'>
                                        <span className='dot'>
                                            <BsDot className='icon'/>
                                        </span>
                                        Dot
                                    </span>
                            </div>
                            </div>
                        </div>
                         )
                    })
                }
            </div>
        </div>
    </section>
  )
}

export default Recommendation
