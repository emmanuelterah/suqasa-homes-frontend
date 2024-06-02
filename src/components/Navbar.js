import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <div className="navbar">
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/about">About</NavLink></li>
                <li><NavLink to="/properties">Properties</NavLink></li>
                <li><NavLink to="/contact">Contacts</NavLink></li>
                <li><NavLink to="/signup">Sign Up</NavLink></li>
                <li><NavLink to="/login">Login</NavLink></li>
            </ul>
        </div>
    )
}

export default Navbar;