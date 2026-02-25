import React from 'react';

const BmiResult = ({ bmi }) => {
    return (
        <div className="bmi-header">
            <h3>Your BMI</h3>
            <div id="bmi-value" className="bmi-result-box">
                {bmi}
            </div>
        </div>
    );
}

export default BmiResult;
