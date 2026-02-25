import React from 'react';
import BmiResult from './BmiResult';

const BmiImage = ({ bmi }) => {
    let position = 0;
    if (bmi < 18.5) {
        position = 10 + ((bmi / 18.5) * 10);
    } else if (bmi >= 18.5 && bmi < 25) {
        position = 25 + ((bmi - 18.5) / 6.5) * 15;
    } else if (bmi >= 25 && bmi < 30) {
        position = 45 + ((bmi - 25) / 5) * 15;
    } else if (bmi >= 30 && bmi < 35) {
        position = 65 + ((bmi - 30) / 5) * 15;
    } else {
        position = 85;
    }
    
    if (position > 96) position = 96; 
    if (position < 2) position = 2;

    return (
        <div className="bmi-image-wrapper">
            <BmiResult bmi={bmi} />
            <img src="assets/bmi-index.jpg" alt="BMI Index Chart" className="bmi-img" />
            <div id="bmi-arrow" className="bmi-arrow" style={{left: `${position}%`}}></div>
        </div>
    );
}

export default BmiImage;
