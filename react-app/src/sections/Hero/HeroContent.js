import React from 'react';
import Badge from './Badge';
import HeroButtons from './HeroButtons';

/**
 * Renders the content of the hero section.
 * @returns {JSX.Element} The HeroContent component.
 */
const HeroContent = () => {
    return (
        <div className="hero-content">
            <Badge />
            <h1>Group<br/>Practice<br/>With Trainer</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus odit aut iste. Velit porro rerum, unde modi.</p>
            <HeroButtons />
        </div>
    );
}

export default HeroContent;
