import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import MenuButton from './MenuButton';
import NavLinks from './NavLinks';

/**
 * Renders the navigation bar.
 * @returns {JSX.Element} The Navbar component.
 */
const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    return (
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <Logo />
            <MenuButton />
            <NavLinks />
        </header>
    );
}

export default Navbar;
