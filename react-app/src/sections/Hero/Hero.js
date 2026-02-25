import React from 'react';
import HeroContent from './HeroContent';

/**
 * Renders the hero section.
 * @returns {JSX.Element} The Hero component.
 */
const Hero = ({ heroImage }) => {
    return (
        <section id="home" className="hero-section" style={{ backgroundImage: `url(${heroImage})` }}>
            <HeroContent />
        </section>
    );
}

export default Hero;
