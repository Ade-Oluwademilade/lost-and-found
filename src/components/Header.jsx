import React from 'react';
import { Package } from 'lucide-react';

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center" href="#">
          <Package size={28} className="me-2" />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Lost & Found</span>
        </a>
      </div>
    </nav>
  );
};

export default Header;