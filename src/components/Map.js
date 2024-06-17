import React, { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import './map.css';
import 'leaflet/dist/leaflet.css';

//marker assets
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

function Map({ properties }) {
  const position = [-1.28639, 36.81722];

  // Custom hook to handle map resizing
  function ResetCenterView() {
    const map = useMap();
    useEffect(() => {
      map.setView(position);
    }, [map]);
    return null;
  }

  return (
    <div className="map">
      <MapContainer center={position} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          // attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((property) => (
          // <Marker key={property.id} position={[property.latitude, property.longitude]}></Marker>
          <Marker key={property.id} position={[ -1.26917, 36.73889]}>
            <Popup>
              <div>
                <img src={property.image} alt={property.name} style={{ width: '100px', height:'100px' }} />
                <h4>{property.name}</h4>
                <p>{property.address}</p>
                <p>Ksh. {property.RentAmount}</p>
              </div>
            </Popup>
          </Marker>
        ))}
        <ResetCenterView />
      </MapContainer>
    </div>
  );
}

export default Map;
