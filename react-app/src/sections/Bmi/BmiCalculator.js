import React, { useState } from 'react';

const BmiCalculator = ({ setBmi }) => {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');

    const calculateBmi = (h, w) => {
        if (h > 0 && w > 0) {
            const bmiValue = (w / ((h / 100) * (h / 100))).toFixed(1);
            setBmi(bmiValue);
        } else {
            setBmi('--');
        }
    }

    const handleHeightChange = (e) => {
        const newHeight = e.target.value;
        setHeight(newHeight);
        calculateBmi(newHeight, weight);
    }

    const handleWeightChange = (e) => {
        const newWeight = e.target.value;
        setWeight(newWeight);
        calculateBmi(height, newWeight);
    }

    return (
        <div className="bmi-text">
            <h2>BMI Calculator</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vivamus lacinia odio vitae vestibulum vestibulum.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vivamus lacinia odio vitae vestibulum vestibulum.</p>
            
            <div className="calculator-form">
                <input type="number" value={height} onChange={handleHeightChange} placeholder="Your Height (cm)" />
                <input type="number" value={weight} onChange={handleWeightChange} placeholder="Your Weight (kg)" />
            </div>
        </div>
    );
}

export default BmiCalculator;
