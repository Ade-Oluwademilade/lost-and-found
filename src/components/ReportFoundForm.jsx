import React from 'react';

const ReportFoundForm = ({ formData, handleInputChange, handleSubmit }) => {
  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title mb-4">Report a Found Item</h3>
            <div>
              <div className="mb-3">
                <label className="form-label">Item Title*</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., iPhone 14 Pro"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description*</label>
                <textarea
                  className="form-control"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Provide detailed description..."
                ></textarea>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Category*</label>
                  <select
                    className="form-select"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    <option value="">Select category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Wallet">Wallet</option>
                    <option value="Keys">Keys</option>
                    <option value="Bags">Bags</option>
                    <option value="Jewelry">Jewelry</option>
                    <option value="Documents">Documents</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date Found*</label>
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Location*</label>
                <input
                  type="text"
                  className="form-control"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Where did you find it?"
                />
              </div>
              <hr className="my-4" />
              <h5 className="mb-3">Contact Information</h5>
              <div className="mb-3">
                <label className="form-label">Your Name*</label>
                <input
                  type="text"
                  className="form-control"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email*</label>
                <input
                  type="email"
                  className="form-control"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleInputChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleInputChange}
                />
              </div>
              <button 
                onClick={(e) => handleSubmit(e, 'found')} 
                className="btn btn-success btn-lg w-100 mt-3"
              >
                Submit Found Item Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportFoundForm;