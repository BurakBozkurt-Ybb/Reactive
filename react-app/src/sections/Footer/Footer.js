import React from 'react';
import FooterLogo from './FooterLogo';
import FooterLinks from './FooterLinks';

const Footer = () => {
    const infoLinks = [
        { href: "#", text: "About Us" },
        { href: "#", text: "Classes" },
        { href: "#", text: "Blog" },
        { href: "#", text: "Contact" }
    ];

    const helpLinks = [
        { href: "#", text: "Services" },
        { href: "#", text: "Supports" },
        { href: "#", text: "Terms & Condition" },
        { href: "#", text: "Privacy Policy" }
    ];

    return (
        <footer className="footer">
            <FooterLogo />
            <FooterLinks title="Information" links={infoLinks} />
            <FooterLinks title="Helpful Links" links={helpLinks} />
        </footer>
    );
}

export default Footer;
