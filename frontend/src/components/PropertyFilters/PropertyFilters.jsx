import { FiFilter } from 'react-icons/fi';
import './PropertyFilters.css';

const PropertyFilters = ({ filters, onFilterChange, onSortChange, sort }) => {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="property-filters glass-card">
      <div className="property-filters__row">
        <div className="property-filters__group">
          <FiFilter />
          <select
            value={filters.type || 'all'}
            onChange={(e) => handleChange('type', e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="Villa">Villa</option>
            <option value="Penthouse">Penthouse</option>
            <option value="Estate">Estate</option>
            <option value="House">House</option>
            <option value="Condo">Condo</option>
            <option value="Loft">Loft</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Studio">Studio</option>
            <option value="Apartment">Apartment</option>
          </select>
        </div>

        <div className="property-filters__group">
          <select
            value={filters.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
          >
            <option value="">All Locations</option>
            <option value="Chennai">Chennai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Pune">Pune</option>
            <option value="Delhi">Delhi</option>
            <option value="Gurgaon">Gurgaon</option>
            <option value="Noida">Noida</option>
          </select>
        </div>

        <div className="property-filters__group">
          <select
            value={filters.bedrooms || ''}
            onChange={(e) => handleChange('bedrooms', e.target.value)}
          >
            <option value="">Bedrooms</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>

        <div className="property-filters__group">
          <select
            value={filters.listingType || 'all'}
            onChange={(e) => handleChange('listingType', e.target.value)}
          >
            <option value="all">Buy / Rent</option>
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
          </select>
        </div>

        <div className="property-filters__group">
          <select
            value={filters.minPrice || ''}
            onChange={(e) => handleChange('minPrice', e.target.value)}
          >
            <option value="">Min Price</option>
            <option value="5000000">₹50 L+</option>
            <option value="10000000">₹1 Cr+</option>
            <option value="50000000">₹5 Cr+</option>
            <option value="100000000">₹10 Cr+</option>
          </select>
        </div>

        <div className="property-filters__group property-filters__sort">
          <label>Sort By</label>
          <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
            <option value="">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest</option>
            <option value="area-desc">Largest Area</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PropertyFilters;
