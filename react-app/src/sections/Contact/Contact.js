import React from 'react';
import SectionTitle from '../SectionTitle';
import ContactInfo from './ContactInfo';
import ContactMap from './ContactMap';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <SectionTitle title="CONTACT US" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
            <div className="contact-container">
                <ContactInfo />
                <ContactMap />
            </div>
        </section>
    );
}

export default Contact;
