import { Link } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import { MdBed, MdBathtub } from 'react-icons/md';
import { useComparison } from '../../context/ComparisonContext';
import { formatFullPrice } from '../../utils/formatters';
import SafeImage from '../../components/SafeImage/SafeImage';
import './Compare.css';

const Compare = () => {
  const { compareList, removeFromCompare, clearCompare } = useComparison();

  if (!compareList.length) {
    return (
      <div className="compare-page container">
        <h1 className="section-title">Compare Properties</h1>
        <p className="section-subtitle">No properties selected for comparison.</p>
        <Link to="/properties" className="btn btn-primary">Browse Properties</Link>
      </div>
    );
  }

  const rows = [
    { label: 'Price', key: 'price', format: (p) => formatFullPrice(p.price, p.listingType) },
    { label: 'Location', key: 'location' },
    { label: 'Type', key: 'type' },
    { label: 'Bedrooms', key: 'bedrooms', icon: MdBed },
    { label: 'Bathrooms', key: 'bathrooms', icon: MdBathtub },
    { label: 'Area', key: 'area', format: (p) => `${p?.area?.toLocaleString('en-IN') || '—'} sq ft` },
    { label: 'Year Built', key: 'yearBuilt' },
    { label: 'Status', key: 'status' },
  ];

  return (
    <div className="compare-page">
      <div className="container">
        <div className="compare-page__header">
          <h1 className="section-title">Compare Properties</h1>
          <button className="btn btn-outline" onClick={clearCompare}>Clear All</button>
        </div>

        <div className="compare-page__table glass-card">
          <div className="compare-page__row compare-page__row--header">
            <div className="compare-page__label" />
            {compareList.map((p) => (
              <div key={p.id} className="compare-page__col">
                <button className="compare-page__remove" onClick={() => removeFromCompare(p.id)}>
                  <FiX />
                </button>
                <SafeImage src={p?.images?.[0]} alt={p?.title} />
                <h3>{p?.title}</h3>
                <Link to={`/properties/${p?.id}`} className="btn btn-primary btn-ripple">
                  View Details
                </Link>
              </div>
            ))}
          </div>

          {rows.map((row) => (
            <div key={row.key} className="compare-page__row">
              <div className="compare-page__label">{row.label}</div>
              {compareList.map((p) => (
                <div key={p.id} className="compare-page__col">
                  {row.format ? row.format(p) : p?.[row.key]}
                </div>
              ))}
            </div>
          ))}

          <div className="compare-page__row">
            <div className="compare-page__label">Amenities</div>
            {compareList.map((p) => (
              <div key={p.id} className="compare-page__col">
                <div className="compare-page__tags">
                  {(p?.amenities || []).map((a) => (
                    <span key={a} className="compare-page__tag">{a}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compare;
