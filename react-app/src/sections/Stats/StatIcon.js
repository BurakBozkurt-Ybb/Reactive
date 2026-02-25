import React from 'react';

/**
 * Renders an icon for a stat box.
 * @param {object} props - The component props.
 * @param {string} props.icon - The Font Awesome icon class.
 * @returns {JSX.Element} The StatIcon component.
 */
const StatIcon = ({ icon }) => {
    return (
        <i className={`fas ${icon}`}></i>
    );
}

export default StatIcon;
