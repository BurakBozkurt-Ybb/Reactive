import React from 'react';

const ClassContent = ({ data }) => {
    return (
        <div id="class-content" className="class-info">
            <div className="text-side">
                <h3 id="class-title">{data.title}</h3>
                <p id="class-desc">{data.desc}</p>
                <br />
                <h3 id="class-time-title">{data.timeTitle}</h3>
                
                <p id="class-time-1">{data.times[0]}</p>
                <p id="class-time-2">{data.times[1]}</p>
                <p id="class-time-3">{data.times[2]}</p>
            </div>
            <div className="img-side">
                <img src={data.img} alt="Training Image" id="class-img" />
            </div>
        </div>
    );
}

export default ClassContent;
