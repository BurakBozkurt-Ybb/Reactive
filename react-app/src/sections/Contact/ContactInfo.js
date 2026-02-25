import React from 'react';
import InfoItem from './InfoItem';
import ContactForm from './ContactForm';

const ContactInfo = () => {
    return (
        <div className="contact-info">
            <InfoItem title="Mobile Number" text="+135 773 321 4442" />
            <InfoItem title="Email Address" text="demo@demo.com" />
            <h3>Make An Appointment</h3>
            <ContactForm />
        </div>
    );
}

export default ContactInfo;
