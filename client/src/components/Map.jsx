import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchPoints } from '../services/api';
import L from 'leaflet';

const position = [13.7563, 100.5018]; // Bangkok, Thailand

const polygonStyle = {
    color: '#0369a1',
    weight: 1.5,
    fillColor: '#0ea5e9',
    fillOpacity: 0.35,
};

function FitGeoBounds({ data }) {
    const map = useMap();

    useEffect(() => {
        if (!data) return;
        const layer = L.geoJSON(data);
        const bounds = layer.getBounds();
        if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [24, 24] });
        }
    }, [data, map]);

    return null;
}

const Map = () => {
    const [geoData, setGeoData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadPoints = async () => {
            try {
                const data = await fetchPoints();
                setGeoData(data);
            } catch (err) {
                setError('Failed to fetch points');
            } finally {
                setLoading(false);
            }
        };

        loadPoints();
    }, []);

    const pointToLayer = (feature, latlng) => {
        return L.circleMarker(latlng, {
            radius: 7,
            fillColor: '#0ea5e9',
            color: '#ffffff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.9,
        });
    };

    const onEachFeature = (feature, layer) => {
        const props = feature.properties || {};
        const name = props.adm1_name || props.adm1_name1 || props.name;
        const popupContent = `
            <div>
                <h4> Province: ${name || "N/A"}</h4>
        `
        if (name) {
            layer.bindPopup(popupContent);
        }
    };

    if (loading) {
        return <div className="map-message">Loading map data...</div>;
    }

    if (error) {
        return <div className="map-message-error">{error}</div>;
    }

    return (
        <MapContainer
            center={position}
            zoom={6}
            scrollWheelZoom={true}
            style={{ height: '100vh', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {geoData && (
                <>
                    <FitGeoBounds data={geoData} />
                    <GeoJSON
                        data={geoData}
                        style={polygonStyle}
                        pointToLayer={pointToLayer}
                        onEachFeature={onEachFeature}
                    />
                </>
            )}
        </MapContainer>
    );
};

export default Map;
