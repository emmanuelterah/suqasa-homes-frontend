import React from 'react'
import { AiFillInstagram } from 'react-icons/ai'
import { BsHouseCheck, BsTwitter } from 'react-icons/bs'
import { ImFacebook } from 'react-icons/im'
import "./footer.scss";



function Footer() {
  return (
    <div className='footer'>
        <div className='secContainer container grid'>
            <div className='logoDiv'>
                 <div className='footerLogo'>
                    <a href='#' className='logo flex'>
                        <h1 className='flex'><BsHouseCheck className='icon'/>
                        Suqasa</h1>
                    </a>
                 </div>

                 <div className='socials flex'>
                    <ImFacebook className='icon'/>
                    <BsTwitter className='icon'/>
                    <AiFillInstagram className='icon'/>
                 </div>
            </div>

            <div className='footerLinks'>
                <span className='linkTitle'>
                      Information
                </span>

                <li>
                    <a href='#'>Home</a>
                </li>

                <li>
                    <a href='#'>About</a>
                </li>

                <li>
                    <a href='#'>Properties</a>
                </li>

                <li>
                    <a href='#'>Contact</a>
                </li>

                
            </div>

            <div className='footerLinks'>
                <span className='linkTitle'>
                    Helpful Links
                </span>

                <li>
                    <a href='#'>Location</a>
                </li>

                <li>
                    <a href='#'>Support</a>
                </li>

                <li>
                    <a href='#'>Terms & Conditions</a>
                </li>

                <li>
                    <a href='#'>Privacy</a>
                </li>
            </div>

            <div className='footerLinks'>
                <span className='linkTitle'>
                  Contact Us
                </span>
                
                <span className='phone'>+444 565 6654</span>
                <span className='email'>suqasaproperties@gmail.com</span>
                
              
            </div>

            
        </div>
    </div>
  )
}

export default Footer