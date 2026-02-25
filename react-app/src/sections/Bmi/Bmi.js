import React, { useState } from 'react';
import BmiCalculator from './BmiCalculator';
import BmiImage from './BmiImage';

const Bmi = () => {
    const [bmi, setBmi] = useState('--');

    return (
        <section id="bmi" className="bmi-section">
            <div className="bmi-content">
                <BmiCalculator setBmi={setBmi} />
                <BmiImage bmi={bmi} />
            </div>
        </section>
    );
}

export default Bmi;
