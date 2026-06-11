import { useEffect, useState } from 'react';

export const FALLBACK_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop';

export const FALLBACK_AGENT_IMAGE =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face';

const SafeImage = ({ src, alt, fallback = FALLBACK_PROPERTY_IMAGE, ...props }) => {
  const [imgSrc, setImgSrc] = useState(src || fallback);

  useEffect(() => {
    setImgSrc(src || fallback);
  }, [src, fallback]);

  return (
    <img
      {...props}
      src={imgSrc}
      alt={alt || 'Image'}
      loading={props.loading || 'lazy'}
      onError={() => {
        if (imgSrc !== fallback) setImgSrc(fallback);
      }}
    />
  );
};

export default SafeImage;
