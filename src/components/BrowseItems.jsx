import React from 'react';
import { Search, Package } from 'lucide-react';
import ItemCard from './ItemCard';

const BrowseItems = ({ 
  items, 
  searchTerm, 
  setSearchTerm, 
  itemType, 
  setItemType,
  onToggleStatus,
  onMarkResolved,
  onDeleteItem
}) => {
  const filteredItems = items.filter(item => {
    const matchesType = itemType === 'all' || item.type === itemType;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div>
      {/* Search and Filter */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <Search size={20} />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search by title, description, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-4">
          <select 
            className="form-select"
            value={itemType}
            onChange={(e) => setItemType(e.target.value)}
          >
            <option value="all">All Items</option>
            <option value="lost">Lost Items</option>
            <option value="found">Found Items</option>
          </select>
        </div>
      </div>

      {/* Items Grid */}
      <div className="row g-4">
        {filteredItems.map(item => (
          <ItemCard 
            key={item.id} 
            item={item}
            onToggleStatus={onToggleStatus}
            onMarkResolved={onMarkResolved}
            onDeleteItem={onDeleteItem}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-5">
          <Package size={64} className="text-muted mb-3" />
          <h4 className="text-muted">No items found</h4>
          <p className="text-muted">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default BrowseItems;