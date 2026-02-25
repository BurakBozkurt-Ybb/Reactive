import React from 'react';

const ContactForm = () => {
    return (
        <form className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Message"></textarea>
            <button type="submit" className="btn-orange">Send Message</button>
        </form>
    );
}

export default ContactForm;
