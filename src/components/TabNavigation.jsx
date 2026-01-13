import React from 'react';

const TabNavigation = ({ activeTab, setActiveTab }) => {
  return (
    <ul className="nav nav-tabs mb-4">
      <li className="nav-item">
        <button 
          className={`nav-link ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
        >
          Browse Items
        </button>
      </li>
      <li className="nav-item">
        <button 
          className={`nav-link ${activeTab === 'report-lost' ? 'active' : ''}`}
          onClick={() => setActiveTab('report-lost')}
        >
          Report Lost Item
        </button>
      </li>
      <li className="nav-item">
        <button 
          className={`nav-link ${activeTab === 'report-found' ? 'active' : ''}`}
          onClick={() => setActiveTab('report-found')}
        >
          Report Found Item
        </button>
      </li>
    </ul>
  );
};

export default TabNavigation;