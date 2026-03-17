import React, { useState } from 'react';
import './Gallery.css';

const images = [
  { id: 1, url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', alt: 'Delicious Food' },
  { id: 2, url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80', alt: 'Grilled Dishes' },
  { id: 3, url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80', alt: 'BBQ Platter' },
  { id: 4, url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80', alt: 'Gourmet Meal' },
  { id: 5, url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80', alt: 'Restaurant Interior' },
  { id: 6, url: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80', alt: 'Fresh Pasta' },
  { id: 7, url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80', alt: 'Dessert' },
  { id: 8, url: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80', alt: 'Breakfast' },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (img) => setLightbox(img);
  const closeLightbox = () => setLightbox(null);

  return (
    <section className="gallery-page">
      <div className="section-padding">
        <h2 className="section-title">📸 Our Gallery</h2>
        <div className="gallery-grid">
          {images.map((img) => (
            <div
              key={img.id}
              className="gallery-item"
              style={{ backgroundImage: `url(${img.url})` }}
              onClick={() => openLightbox(img)}
              role="button"
              aria-label={img.alt}
            >
              <div className="gallery-overlay">
                <span className="gallery-zoom">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>✕</button>
          <img src={lightbox.url} alt={lightbox.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Gallery;