import React from 'react';

const FooterLinks = ({ title, links }) => {
    return (
        <div className="footer-links">
            <h4>{title}</h4>
            {links.map((link, index) => (
                <a key={index} href={link.href}>{link.text}</a>
            ))}
        </div>
    );
}

export default FooterLinks;
