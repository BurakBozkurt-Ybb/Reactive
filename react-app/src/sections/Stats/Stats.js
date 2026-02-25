import React from 'react';
import StatBox from './StatBox';

/**
 * Renders the stats section.
 * @returns {JSX.Element} The Stats component.
 */
const Stats = () => {
    return (
        <section className="stats-container">
            <StatBox count="325" label="Course" />
            <StatBox count="405" label="Work Out" />
            <StatBox count="305" label="Working Hour" />
            <StatBox count="705" label="Happy Client" />
        </section>
    );
}

export default Stats;
