import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

interface LeafletMapProps {
  lat?: number;
  lng?: number;
  zoom?: number;
  clinicName?: string;
  address?: string;
}

export const LeafletMap: React.FC<LeafletMapProps> = ({
  lat = 37.7749,
  lng = -122.4194,
  zoom = 15,
  clinicName = 'CarePulse Central Medical Center',
  address = '742 Evergreen Terrace, Springfield, OR'
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Inject Leaflet CSS dynamically if not already present
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current).setView([lat, lng], zoom);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom pulse marker icon
    const customIcon = L.divIcon({
      className: 'custom-leaflet-marker',
      html: `<div style="
        background: linear-gradient(135deg, #0d9488, #0891b2);
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 3px solid #ffffff;
        box-shadow: 0 4px 12px rgba(13,148,136,0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
      ">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
        </svg>
      </div>`,
      iconSize: [38, 38],
      iconAnchor: [19, 19],
    });

    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

    marker.bindPopup(`
      <div style="font-family: system-ui, -apple-system, sans-serif; padding: 4px; max-width: 200px;">
        <h4 style="margin:0 0 4px 0; font-weight:700; color:#0f172a; font-size:13px;">${clinicName}</h4>
        <p style="margin:0 0 8px 0; font-size:11px; color:#64748b; line-height:1.4;">${address}</p>
        <span style="display:inline-block; font-size:10px; font-weight:600; color:#0d9488; background:#f0fdf4; padding:2px 8px; border-radius:12px;">Open Now 24/7</span>
      </div>
    `).openPopup();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, zoom, clinicName, address]);

  return (
    <div className="relative w-full h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm z-10">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
