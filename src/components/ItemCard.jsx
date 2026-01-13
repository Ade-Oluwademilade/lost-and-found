import React from 'react';
import { MapPin, Calendar, User, AlertCircle, CheckCircle, RefreshCw, Trash2, Check } from 'lucide-react';

const ItemCard = ({ item, onToggleStatus, onMarkResolved, onDeleteItem }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <div className={`card h-100 shadow-sm hover-card ${item.status === 'resolved' ? 'opacity-75' : ''}`}>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <span className={`badge ${item.type === 'lost' ? 'bg-danger' : 'bg-success'}`}>
              {item.type === 'lost' ? (
                <AlertCircle size={14} className="me-1" />
              ) : (
                <CheckCircle size={14} className="me-1" />
              )}
              {item.type.toUpperCase()}
            </span>
            <div className="d-flex gap-1">
              <span className="badge bg-secondary">{item.category}</span>
              {item.status === 'resolved' && (
                <span className="badge bg-info">Resolved</span>
              )}
            </div>
          </div>
          <h5 className="card-title">{item.title}</h5>
          <p className="card-text text-muted">{item.description}</p>
          <div className="mt-3">
            <div className="d-flex align-items-center text-muted mb-2">
              <MapPin size={16} className="me-2" />
              <small>{item.location}</small>
            </div>
            <div className="d-flex align-items-center text-muted mb-2">
              <Calendar size={16} className="me-2" />
              <small>{item.date}</small>
            </div>
            <div className="d-flex align-items-center text-muted">
              <User size={16} className="me-2" />
              <small>{item.contact}</small>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="mt-3 d-flex gap-2 flex-wrap">
            <button 
              className="btn btn-primary btn-sm flex-grow-1"
              onClick={() => alert('Contact feature coming soon!')}
            >
              Contact Owner
            </button>
          </div>
          
          <div className="mt-2 d-flex gap-2">
            <button 
              className="btn btn-outline-secondary btn-sm flex-grow-1"
              onClick={() => onToggleStatus(item.id)}
              title={`Change to ${item.type === 'lost' ? 'Found' : 'Lost'}`}
            >
              <RefreshCw size={14} className="me-1" />
              {item.type === 'lost' ? 'Mark as Found' : 'Mark as Lost'}
            </button>
            
            <button 
              className={`btn btn-sm ${item.status === 'resolved' ? 'btn-warning' : 'btn-success'}`}
              onClick={() => onMarkResolved(item.id)}
              title={item.status === 'resolved' ? 'Mark as Active' : 'Mark as Resolved'}
            >
              <Check size={14} />
            </button>
            
            <button 
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDeleteItem(item.id)}
              title="Delete Item"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;