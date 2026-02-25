import React from 'react';

/**
 * Renders the menu button for mobile navigation.
 * @returns {JSX.Element} The MenuButton component.
 */
const MenuButton = () => {
    return (
        <>
            <input type="checkbox" id="menu-toggle" />
            <label htmlFor="menu-toggle" className="menu-btn" id="menu-btn">
                <i className="fa-solid fa-bars"></i>
            </label>
        </>
    );
}

export default MenuButton;
