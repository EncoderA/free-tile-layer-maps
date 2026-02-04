"use client";

import { useEffect, useRef } from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
// @ts-expect-error - ol/ol.css has no type declarations
import "ol/ol.css";
import { XYZ } from "ol/source";

export function OpenLayersMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Create OpenLayers map
    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new XYZ({
            url: "http://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", // 's' = satellite, 'm' = map, 't' = terrain
          }),
        }),
        // markerLayer,
      ],
      view: new View({
        // Center on Srinagar, J&K (in EPSG:3857 Web Mercator projection)
        // OpenLayers uses [lon, lat] in degrees, then transforms to projection
        center: [0, 0], // Will set with fromLonLat
        zoom: 2,
      }),
    });

    // Import and use fromLonLat for proper coordinate transformation
    import("ol/proj").then(({ fromLonLat }) => {
      map.getView().setCenter(fromLonLat([74.7973, 34.0837])); // Srinagar, J&K
      map.getView().setZoom(6);
    });

    mapInstanceRef.current = map;

    return () => {
      map.setTarget(undefined);
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full" />
      <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-md text-sm font-medium border shadow-sm">
        OpenLayers (OSM)
      </div>
    </div>
  );
}
