import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import TabNavigation from './components/TabNavigation';
import BrowseItems from './components/BrowseItems';
import ReportLostForm from './components/ReportLostForm';
import ReportFoundForm from './components/ReportFoundForm';
import { initialItems } from './data/initialItems';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('browse');
  const [itemType, setItemType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState(initialItems);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    date: '',
    contactName: '',
    contactEmail: '',
    contactPhone: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e, type) => {
    e.preventDefault();
    const newItem = {
      id: items.length + 1,
      type: type,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      location: formData.location,
      date: formData.date,
      contact: formData.contactName,
      status: 'active'
    };
    setItems([newItem, ...items]);
    setFormData({
      title: '',
      description: '',
      category: '',
      location: '',
      date: '',
      contactName: '',
      contactEmail: '',
      contactPhone: ''
    });
    setActiveTab('browse');
  };

  // NEW FUNCTION: Toggle item status
  const handleToggleStatus = (itemId) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          type: item.type === 'lost' ? 'found' : 'lost'
        };
      }
      return item;
    }));
  };

  // NEW FUNCTION: Mark item as resolved/returned
  const handleMarkResolved = (itemId) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          status: item.status === 'active' ? 'resolved' : 'active'
        };
      }
      return item;
    }));
  };

  // NEW FUNCTION: Delete item
  const handleDeleteItem = (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== itemId));
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Header />
      <Hero 
        onReportLost={() => setActiveTab('report-lost')}
        onReportFound={() => setActiveTab('report-found')}
      />
      
      <div className="container py-5">
        <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {activeTab === 'browse' && (
          <BrowseItems 
            items={items}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            itemType={itemType}
            setItemType={setItemType}
            onToggleStatus={handleToggleStatus}
            onMarkResolved={handleMarkResolved}
            onDeleteItem={handleDeleteItem}
          />
        )}

        {activeTab === 'report-lost' && (
          <ReportLostForm 
            formData={formData}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
          />
        )}

        {activeTab === 'report-found' && (
          <ReportFoundForm 
            formData={formData}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
          />
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;