import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import './SearchBar.css';

const SearchBar = ({ variant = 'hero', initialValues = {} }) => {
  const navigate = useNavigate();
  const [location, setLocation] = useState(initialValues.location || '');
  const [listingType, setListingType] = useState(initialValues.listingType || 'all');
  const [propertyType, setPropertyType] = useState(initialValues.type || 'all');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) {
      params.set('location', location);
      params.set('search', location);
    }
    if (listingType !== 'all') params.set('listingType', listingType);
    if (propertyType !== 'all') params.set('type', propertyType);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form className={`search-bar search-bar--${variant}`} onSubmit={handleSearch}>
      <div className="search-bar__field">
        <FiMapPin className="search-bar__icon" />
        <input
          type="text"
          placeholder="Search location, city..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <select value={listingType} onChange={(e) => setListingType(e.target.value)}>
          <option value="all">Buy / Rent</option>
          <option value="Buy">Buy</option>
          <option value="Rent">Rent</option>
        </select>
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
          <option value="all">Property Type</option>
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

      <button type="submit" className="btn btn-primary btn-ripple search-bar__btn">
        <FiSearch />
        Search
      </button>
    </form>
  );
};

export default SearchBar;
