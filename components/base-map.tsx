import { Map, MapControls } from "@/components/ui/map";
import type { StyleSpecification } from "maplibre-gl";

// Google Maps tiles as a MapLibre Style Specification
// MapLibre requires a style JSON object, not just a tile URL
const googleMapsStyle: StyleSpecification = {
  version: 8,
  name: "Google Maps",
  sources: {
    "google-maps": {
      type: "raster",
      tiles: [
        "http://mt0.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
        "http://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
        "http://mt2.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
        "http://mt3.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
      ],
      tileSize: 256,
      attribution: "© Google Maps",
    },
  },
  layers: [
    {
      id: "google-maps-layer",
      type: "raster",
      source: "google-maps",
      minzoom: 0,
      maxzoom: 22,
    },
  ],
};

export function MapLibreMap() {
  return (
    <div className="relative w-full h-full">
      <Map
        center={[74.7973, 34.0837]}
        zoom={6}
        // Use Google Maps tiles via custom style
        // styles={{
        //   light: googleMapsStyle,
        //   dark: googleMapsStyle,
        // }}
        // 🌍 Globe projection - shows spherical Earth when zoomed out
        projection={{ type: "globe" }}
      >
        <MapControls showZoom={true} />
      </Map>
      <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-md text-sm font-medium border shadow-sm">
        MapLibre GL (Google Tiles)
      </div>
    </div>
  );
}
