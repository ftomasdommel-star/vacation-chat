'use client';

interface PropertyMapProps {
  lat: number;
  lng: number;
  address: string;
}

export default function PropertyMap({ lat, lng, address }: PropertyMapProps) {
  // Using OpenStreetMap embed (free, no API key required)
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.01}%2C${lng + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;

  const openInMaps = () => {
    // Open in Google Maps for navigation
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <div className="relative">
      <iframe
        src={mapUrl}
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Property Location Map"
        className="w-full"
      />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <div className="bg-white dark:bg-gray-800 rounded-lg px-3 py-2 shadow-lg text-sm text-gray-700 dark:text-gray-300 max-w-[60%] truncate">
          📍 {address}
        </div>
        <button
          onClick={openInMaps}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Get Directions
        </button>
      </div>
    </div>
  );
}
