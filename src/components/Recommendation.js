import React, {useState} from 'react'
import { BsArrowLeftShort, BsArrowRightShort, BsDot } from 'react-icons/bs'
import "./recommendation.scss"
import nairobi1 from "../Assets/nairobi1.jpg"
import city1 from "../Assets/city1_11zon.jpg"
import city2 from "../Assets/city2_11zon.jpg"
import city3 from "../Assets/city3.jpg"
import city4 from "../Assets/city4.jpg"


const Data = [
    {
        id: 1,
        imgSrc: nairobi1,
        destTitle: 'Lake Nakuru',
        location: 'Nakuru',
        grade: 'Serene Environment',
    },
    {
        id: 2,
        imgSrc: city1,
        destTitle: 'Green city in the sun',
        location: 'Nairobi',
        grade: 'Serene Environment',
    },
    {
        id: 3,
        imgSrc: city2,
        destTitle: 'Leaf suburbs',
        location: 'Nyeri',
        grade: 'Serene Environment',
    },
    {
        id: 4,
        imgSrc: city3,
        destTitle: 'Uptown markets',
        location: 'Nairobi',
        grade: 'Serene Environment',
    },
    {
        id: 5,
        imgSrc: city4,
        destTitle: 'Ranch and upcountry',
        location: 'Laikipia',
        grade: 'Serene Environment',
    },
    {
        id: 6,
        imgSrc: city2,
        destTitle: 'Ranch and upcountry',
        location: 'Magadi',
        grade: 'Serene Environment',
    }
]

// const Recommendation = () => {
//   return (
//     <section className='popular section container'>
//         <div className='secContainer'>

//             <div className='secHeader flex'>
//                 <div className='textDiv'>
//                     <h2 className='secTitle'>
//                         Best Recommendation
//                     </h2>

//                     <p>
//                     Start your journey to finding the perfect home today with expert advice and personalized service.
//                     </p>
//                 </div>

//                 <div className='iconsDiv flex'>
//                     <BsArrowLeftShort className='icon leftIcon'/>
//                     <BsArrowRightShort className='icon'/>
//                 </div>
//             </div>

//             <div className='mainContent grid'>
//                 {Data.map(({id, imgSrc, destTitle, location, grade})=>{
//                     return(
//                         <div className='singleDestination'>
//                             <div className='destImage'>
//                                 <img src={imgSrc} alt="title"/>
//                                 <div className='overlayInfo'>
//                                     <h3>{destTitle}</h3>
//                                     <p>
//                                         {Location}
//                                     </p>
//                                     <BsArrowRightShort className='icon'/>
//                                 </div>
//                             </div>

//                             <div className='destFooter'>
//                             <div className='number'>                                
//                                 0{id}
//                             </div> 

//                             <div className='destText flex'>
//                                     <h6>
//                                         {location}
//                                     </h6>
//                                     <span className='flex'>
//                                         <span className='dot'>
//                                             <BsDot className='icon'/>
//                                         </span>
//                                         Dot
//                                     </span>
//                             </div>
//                             </div>
//                         </div>
//                          )
//                     })
//                 }
//             </div>
//         </div>
//     </section>
//   )
// }

// export default Recommendation



const Recommendation = () => {
    const [currentItem, setCurrentItem] = useState(0);

    const nextItem = () => {
        setCurrentItem((currentItem + 1) % Data.length);
    };

    const prevItem = () => {
        setCurrentItem((currentItem - 1 + Data.length) % Data.length);
    };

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
                        <BsArrowLeftShort className='icon leftIcon' onClick={prevItem} />
                        <BsArrowRightShort className='icon' onClick={nextItem} />
                    </div>
                </div>

                <div className='mainContent grid'>
                    {Data.map(({ id, imgSrc, destTitle, location }) => (
                        <div className={id === currentItem + 1 ? 'singleDestination active' : 'singleDestination'} key={id}>
                            <div className='destImage'>
                                <img src={imgSrc} alt={destTitle} />
                                <div className='overlayInfo'>
                                    <h3>{destTitle}</h3>
                                    <p>{location}</p>
                                    <BsArrowRightShort className='icon' />
                                </div>
                            </div>

                            <div className='destFooter'>
                                <div className='number'>0{id}</div>
                                <div className='destText flex'>
                                    <h6>{location}</h6>
                                    <span className='flex'>
                                        <span className='dot'>
                                            <BsDot className='icon' />
                                        </span>
                                        {location} {/* Not sure what this was supposed to be */}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Recommendation;
