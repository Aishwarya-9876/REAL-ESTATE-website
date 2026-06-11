import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProperties } from '../../services/api';
import SearchBar from '../../components/SearchBar/SearchBar';
import PropertyFilters from '../../components/PropertyFilters/PropertyFilters';
import PropertyGrid from '../../components/PropertyGrid/PropertyGrid';
import Pagination from '../../components/Pagination/Pagination';
import { PropertyGridSkeleton } from '../../components/Loader/Loader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Properties.css';

const Properties = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const revealRef = useScrollReveal();

  const filters = {
    type: searchParams.get('type') || 'all',
    location: searchParams.get('location') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    listingType: searchParams.get('listingType') || 'all',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    search: searchParams.get('search') || '',
  };
  const sort = searchParams.get('sort') || '';
  const page = parseInt(searchParams.get('page') || '1');

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: 6, sort };
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== 'all') params[key] = value;
      });
      const res = await getProperties(params);
      setProperties(res.data?.data || []);
      setPagination(res.data?.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, sort, searchParams.toString()]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const updateParams = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value && value !== 'all') {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    if (!updates.page) newParams.set('page', '1');
    setSearchParams(newParams);
  };

  return (
    <div className="properties-page" ref={revealRef}>
      <div className="container scroll-reveal">
        <div className="properties-page__header">
          <h1 className="section-title">Properties</h1>
          <p className="section-subtitle">
            Discover our curated collection of luxury properties worldwide.
          </p>
        </div>

        <SearchBar
          variant="compact"
          initialValues={{
            location: filters.location,
            listingType: filters.listingType,
            type: filters.type,
          }}
        />

        <PropertyFilters
          filters={filters}
          sort={sort}
          onFilterChange={(newFilters) => updateParams(newFilters)}
          onSortChange={(newSort) => updateParams({ sort: newSort })}
        />

        <p className="properties-page__count">
          Showing {properties.length} of {pagination.total} properties
        </p>

        {error && (
          <div className="properties-page__error glass-card">
            <p>{error}</p>
            <button className="btn btn-primary btn-ripple" onClick={fetchProperties}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <PropertyGridSkeleton count={6} />
        ) : (
          <>
            <PropertyGrid properties={properties} />
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={(p) => updateParams({ page: String(p) })}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Properties;
