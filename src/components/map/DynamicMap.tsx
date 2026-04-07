'use client'
import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Report } from '@/types';
import ReportCard from '../report/ReportCard';

// Fix for default Leaflet markers in React
const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// A component to auto-center map when location is chosen
function RecenterAutomatically({lat, lng}: {lat: number, lng: number}) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng]);
  }, [lat, lng, map]);
  return null;
}

function MapEvents({ onClick }: { onClick: (e: any) => void }) {
  const map = useMap();
  useEffect(() => {
    map.on('click', onClick);
    return () => {
      map.off('click', onClick);
    };
  }, [map, onClick]);
  return null;
}

interface MapProps {
  reports?: Report[];
  center?: [number, number];
  zoom?: number;
  interactive?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
  selectedLocation?: [number, number] | null;
}

export default function DynamicMap({ 
  reports = [], 
  center = [33.5731, -7.5898], // Default to Casablanca
  zoom = 13,
  interactive = true,
  onLocationSelect,
  selectedLocation
}: MapProps) {
  const [mapRendered, setMapRendered] = useState(false);

  useEffect(() => {
    setMapRendered(true);
  }, []);

  if (!mapRendered) return <div className="w-full h-full bg-muted animate-pulse" />;

  const handleMapClick = (e: any) => {
    if (onLocationSelect && e.latlng) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    }
  };

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer 
        center={selectedLocation || center} 
        zoom={zoom} 
        scrollWheelZoom={interactive}
        dragging={interactive}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        <MapEvents onClick={handleMapClick} />
        
        {reports.map((report) => (
          <Marker 
            key={report.id} 
            position={[report.location.lat, report.location.lng]}
            icon={customIcon}
          >
            <Popup className="p-0 border-0 rounded-xl overflow-hidden shadow-xl" minWidth={260} maxWidth={260}>
              <div className="-m-[13px] bg-background">
                <ReportCard report={report} />
              </div>
            </Popup>
          </Marker>
        ))}

        {selectedLocation && (
          <Marker position={selectedLocation} icon={customIcon} />
        )}

        {(selectedLocation || center) && (
          <RecenterAutomatically 
            lat={selectedLocation ? selectedLocation[0] : center[0]} 
            lng={selectedLocation ? selectedLocation[1] : center[1]} 
          />
        )}
      </MapContainer>
    </div>
  );
}
