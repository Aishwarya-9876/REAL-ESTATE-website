export const formatPrice = (price, listingType = 'Buy') => {
  if (!price && price !== 0) return '—';
  if (listingType === 'Rent') {
    return `₹${price.toLocaleString('en-IN')}/mo`;
  }
  if (price >= 10000000) {
    const cr = price / 10000000;
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)} Cr`;
  }
  if (price >= 100000) {
    const lakhs = price / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
};

export const formatFullPrice = (price, listingType = 'Buy') => {
  if (!price && price !== 0) return '—';
  if (listingType === 'Rent') {
    return `₹${price.toLocaleString('en-IN')}/month`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
};

export const formatArea = (area) => {
  if (!area) return '—';
  return `${area.toLocaleString('en-IN')} sq ft`;
};
