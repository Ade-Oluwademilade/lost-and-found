import React from 'react';

const Hero = ({ onReportLost, onReportFound }) => {
  return (
    <div className="bg-primary text-white py-5">
      <div className="container text-center">
        <h1 className="display-4 mb-3">Reuniting People with Their Belongings</h1>
        <p className="lead mb-4">Report lost items or help return found items to their owners</p>
        <div className="d-flex justify-content-center gap-3">
          <button 
            className="btn btn-light btn-lg px-4"
            onClick={onReportLost}
          >
            Report Lost Item
          </button>
          <button 
            className="btn btn-outline-light btn-lg px-4"
            onClick={onReportFound}
          >
            Report Found Item
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;