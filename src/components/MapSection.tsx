import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

export function MapSection() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const busLocations = [
    { id: 'bus1', position: [28.6139, 77.2090], route: '101', status: 'On Time' },
    { id: 'bus2', position: [28.6129, 77.2295], route: '205', status: 'Delayed 5 min' },
    { id: 'bus3', position: [28.6169, 77.2100], route: '89', status: 'On Time' },
  ];

  const mapHeight = isFullScreen ? '100vh' : '300px';

  return (
    <div style={{ width: '100%', height: mapHeight, position: 'relative' }}>
      <MapContainer center={[28.6139, 77.2090]} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {busLocations.map((bus) => (
          <Marker key={bus.id} position={bus.position}>
            <Popup>
              <div>
                <strong>Route:</strong> {bus.route}<br />
                <strong>Status:</strong> {bus.status}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <button
        onClick={() => setIsFullScreen(!isFullScreen)}
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          padding: '6px 12px',
          borderRadius: 4,
          border: 'none',
          backgroundColor: '#fff',
          cursor: 'pointer',
          boxShadow: '0 0 5px rgba(0,0,0,0.3)'
        }}
      >
        {isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
      </button>
    </div>
  );
}
