import React, {useState} from "react";
import "./Navbar.scss";
import { AiFillCloseCircle } from "react-icons/ai";
import { BsHouseCheck } from "react-icons/bs";
import { TbGridDots } from "react-icons/tb";

function Navbar() {

    const [active, setActive] = useState('navBar')
    const showNav =()=> {
        setActive('navBar activeNavbar')
    }

    const removeNav =()=> {
        setActive('navBar')
    }

    const [transparent, setTransparent] = useState('header')
    const addBg = () => {
        if (window.scrollY >= 10){
            setTransparent('header activeHeader')
        }
        else {
            setTransparent('header')
        }
    }
    window.addEventListener('scroll', addBg)

    return (
        <section className="navBarSection">

            <div className={transparent}>
                <div className="logoDiv">
                    <a href="#" className="logo">
                        <h1 className="flex"><BsHouseCheck className="icon"/>
                        Suqasa
                        </h1>
                    </a>
                </div>


                <div className={active}>
                    <ul className="navLists flex">
                        <li className="navItem">
                            <a className="navLink" href="/">Home</a>
                        </li>
                        <li className="navItem">
                            <a className="navLink" href="/about">About</a>
                        </li>
                        <li className="navItem">
                            <a className="navLink" href="/properties">Properties</a>
                        </li>
                        <li className="navItem">
                            <a className="navLink" href="/contact">Contacts</a>
                        </li>

                        <div className="headerBtns flex">
                            <button className="btn">
                                <a href="/signup">Sign Up</a>
                            </button>
                            <button className="btn loginBtn">
                                <a href="/login">Login</a>
                            </button>
                        </div>
                    </ul>

                    <div onClick={removeNav} className="closeNavbar">
                        <AiFillCloseCircle className="icon"/>
                    </div>

                </div>

                <div onClick={showNav} className="toggleNavbar">
                    <TbGridDots className="icon"/>
                </div>
            </div>
        </section>
    )
}

export default Navbar;