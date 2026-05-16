"use client";

import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import L from "leaflet";
import {
  vietnamCenter,
  vietnamBounds,
  mapZoomLevels,
} from "~/data/vietnamGeoJSON";
import { vietnamEventsMockData } from "~/data/vietnamEventsMockData";
import vnGeoJSON from "~/data/vn_provinces.json";
import "leaflet/dist/leaflet.css";

const MAX_ZOOM = mapZoomLevels.province + 1;

const DEFAULT_STYLE = {
  color: "#86efac",
  fillColor: "#dcfce7",
  fillOpacity: 1,
  weight: 0.8,
};

const HOVER_STYLE = {
  color: "#22c55e",
  fillColor: "#bbf7d0",
  fillOpacity: 1,
  weight: 1.5,
};

const SELECTED_STYLE = {
  color: "#16a34a",
  fillColor: "#86efac",
  fillOpacity: 1,
  weight: 2,
};

function eventMarkerHTML(event) {
  return `
    <div class="event-marker" style="
      font-size: 22px;
      cursor: pointer;
      transition: transform 0.2s;
      line-height: 1;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
    " onmouseover="this.style.transform='scale(1.3)'" onmouseout="this.style.transform='scale(1)'">
      ${event.icon}
    </div>`;
}

const VietnamMap = ({
  selectedProvince,
  onProvinceSelect,
  onMapClick,
  focusLatLng,
}) => {
  const { i18n } = useTranslation();
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const eventMarkersRef = useRef([]);
  const mapContainerRef = useRef(null);
  const geoJsonLayerRef = useRef(null);
  const selectedTooltipRef = useRef(null);
  const hasFittedRef = useRef(false);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: vietnamCenter,
      zoom: mapZoomLevels.overview,
      zoomControl: false,
      maxZoom: MAX_ZOOM,
      minZoom: mapZoomLevels.overview,
      maxBounds: vietnamBounds,
      maxBoundsViscosity: 0.8,
      attributionControl: false,
    }).setView(vietnamCenter, mapZoomLevels.overview);

    L.control.zoom({ position: "topright" }).addTo(map);

    mapInstanceRef.current = map;
  }, []);

  // Map click handler
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const clickHandler = (e) => {
      if (onMapClick) onMapClick(e.latlng);
    };

    map.on("click", clickHandler);
    return () => map.off("click", clickHandler);
  }, [onMapClick]);

  // Fly to point
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !focusLatLng) return;
    map.flyTo([focusLatLng.lat, focusLatLng.lng], mapZoomLevels.province, {
      duration: 1.2,
      easeLinearity: 0.25,
    });
  }, [focusLatLng]);

  // Province GeoJSON layer with hover/select
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (geoJsonLayerRef.current) {
      map.removeLayer(geoJsonLayerRef.current);
      geoJsonLayerRef.current = null;
    }

    if (selectedTooltipRef.current) {
      map.removeLayer(selectedTooltipRef.current);
      selectedTooltipRef.current = null;
    }

    const layer = L.geoJSON(vnGeoJSON, {
      style: (feature) => {
        if (feature?.properties?.Name_VI === selectedProvince) {
          return SELECTED_STYLE;
        }
        return DEFAULT_STYLE;
      },
      onEachFeature: (feature, l) => {
        const name = feature.properties.Name_VI;

        // Tooltip on hover
        l.bindTooltip(name, {
          sticky: true,
          className: "province-label",
          opacity: 0.9,
          direction: "center",
        });

        // Click handler
        l.on("click", (e) => {
          L.DomEvent.stopPropagation(e);
          onProvinceSelect(name);
        });

        // Hover effects
        l.on("mouseover", () => {
          if (name !== selectedProvince) {
            l.setStyle(HOVER_STYLE);
            l.bringToFront();
          }
        });

        l.on("mouseout", () => {
          if (name !== selectedProvince) {
            l.setStyle(DEFAULT_STYLE);
          }
        });
      },
    }).addTo(map);

    geoJsonLayerRef.current = layer;

    // Fit map to Vietnam bounds on first load
    if (!hasFittedRef.current) {
      map.invalidateSize();
      const bounds = layer.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [20, 20], maxZoom: mapZoomLevels.overview });
      }
      hasFittedRef.current = true;
    }

    // Permanent tooltip for selected province
    if (selectedProvince && geoJsonLayerRef.current) {
      geoJsonLayerRef.current.eachLayer((l) => {
        if (l.feature?.properties?.Name_VI === selectedProvince) {
          const center = l.getBounds().getCenter();
          const label = L.tooltip({
            permanent: true,
            direction: "center",
            className: "province-label",
            opacity: 0.9,
          })
            .setLatLng(center)
            .setContent(
              `<span style="font-size:11px;font-weight:700;color:#166534;text-shadow:0 1px 2px rgba(255,255,255,0.8);white-space:nowrap;pointer-events:none">${selectedProvince}</span>`,
            )
            .addTo(map);
          selectedTooltipRef.current = label;
        }
      });
    }
  }, [selectedProvince, onProvinceSelect]);

  // Individual event markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    eventMarkersRef.current.forEach((m) => map.removeLayer(m));
    eventMarkersRef.current = [];

    vietnamEventsMockData.forEach((event) => {
      const icon = L.divIcon({
        html: eventMarkerHTML(event),
        className: "custom-event-marker",
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([event.lat, event.lng], { icon })
        .addTo(map)
        .bindPopup(
          `
          <div style="min-width:200px;max-width:260px;font-family:sans-serif">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              <span style="font-size:22px">${event.icon}</span>
              <span style="font-size:11px;padding:1px 6px;border-radius:4px;background:rgba(212,175,55,0.15);color:#d4af37;font-weight:600">${event.category}</span>
            </div>
            <h3 style="font-size:13px;font-weight:700;margin:0 0 4px 0;color:inherit">${event.title}</h3>
            <p style="font-size:11px;color:#888;margin:0 0 4px 0;line-height:1.4">${event.description}</p>
            <div style="font-size:10px;color:#999;margin-bottom:2px">
              📍 ${event.province} · ${String(event.month).padStart(2, "0")}/${String(event.day).padStart(2, "0")} · <strong>${event.year}</strong>
            </div>
          </div>
        `,
          {
            className: "event-tooltip-popup",
            closeButton: false,
            offset: [0, -8],
          },
        );

      eventMarkersRef.current.push(marker);
    });
  }, [i18n.language]);

  return (
    <div
      ref={mapContainerRef}
      className="relative w-full h-full isolate z-0"
    >
      <div
        ref={mapRef}
        className="w-full h-full"
        style={{ background: "#d1d5db", minHeight: 500 }}
      />
      <style>{`
        .province-label {
          background: none !important;
          border: none !important;
          box-shadow: none !important;
        }
        .province-label::before {
          display: none !important;
        }
      `}</style>
    </div>
  );
};

export default VietnamMap;
