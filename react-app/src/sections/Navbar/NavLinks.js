import React from 'react';

/**
 * Renders the navigation links.
 * @returns {JSX.Element} The NavLinks component.
 */
const NavLinks = () => {
    return (
        <nav className="nav-links" id="nav-links">
            <a href="#home">Home</a>
            <a href="#classes">Classes</a>
            <a href="#trainers">Trainer</a>
            <a href="#review">Review</a>
            <a href="#contact">Contact</a>
            <a href="#join" className="btn-orange">JOIN US</a>
        </nav>
    );
}

export default NavLinks;
