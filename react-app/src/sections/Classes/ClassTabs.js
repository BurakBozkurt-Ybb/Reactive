import React from 'react';

const ClassTabs = ({ activeTab, setActiveTab }) => {
    const tabs = ['yoga', 'group', 'solo', 'stretching'];

    return (
        <div className="class-tabs">
            {tabs.map(tab => (
                <button 
                    key={tab}
                    className={`tab-btn ${activeTab === tab ? 'active' : ''}`} 
                    onClick={() => setActiveTab(tab)}
                >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
            ))}
        </div>
    );
}

export default ClassTabs;
