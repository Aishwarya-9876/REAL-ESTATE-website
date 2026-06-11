import './Loader.css';

export const PropertyCardSkeleton = () => (
  <div className="skeleton-card">
    <div className="skeleton skeleton-card__image" />
    <div className="skeleton-card__body">
      <div className="skeleton skeleton-card__title" />
      <div className="skeleton skeleton-card__price" />
      <div className="skeleton skeleton-card__location" />
      <div className="skeleton-card__details">
        <div className="skeleton skeleton-card__detail" />
        <div className="skeleton skeleton-card__detail" />
        <div className="skeleton skeleton-card__detail" />
      </div>
    </div>
  </div>
);

export const PageLoader = () => (
  <div className="page-loader">
    <div className="page-loader__spinner" />
    <p>Loading...</p>
  </div>
);

export const PropertyGridSkeleton = ({ count = 6 }) => (
  <div className="skeleton-grid">
    {Array.from({ length: count }).map((_, i) => (
      <PropertyCardSkeleton key={i} />
    ))}
  </div>
);

export default PageLoader;
