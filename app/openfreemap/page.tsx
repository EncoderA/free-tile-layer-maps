"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

import { Map, MapControls, useMap } from "@/components/ui/map";

const OPENFREEMAP_DARK_STYLE = "https://tiles.openfreemap.org/styles/dark";
const INDIA_SOURCE_ID = "india-in-json-source";
const INDIA_FILL_LAYER_ID = "india-in-json-fill";
const INDIA_LINE_LAYER_ID = "india-in-json-line";
const INDIA_GEOJSON_URL = "/data/in.json";

function CountryBorderStyler() {
  const { map, isLoaded } = useMap();

  useEffect(() => {
    if (!map || !isLoaded) return;

    const countryLayers = ["boundary_country_z0-4", "boundary_country_z5-"];

    for (const layerId of countryLayers) {
      if (!map.getLayer(layerId)) continue;

      map.setPaintProperty(layerId, "line-color", "#ff2d2d");
      map.setPaintProperty(layerId, "line-opacity", 0.45);
      map.setPaintProperty(layerId, "line-blur", 0);
      map.setPaintProperty(layerId, "line-width", [
        "interpolate",
        ["exponential", 1.2],
        ["zoom"],
        2,
        1,
        5,
        1.5,
        8,
        2,
        12,
        3,
        22,
        6,
      ]);
    }
  }, [map, isLoaded]);

  return null;
}

function IndiaBoundaryFromInJson() {
  const { map, isLoaded } = useMap();

  useEffect(() => {
    if (!map || !isLoaded) return;

    const addIndiaOverlay = async () => {
      try {
        const response = await fetch(INDIA_GEOJSON_URL);
        if (!response.ok) return;

        const geojson = await response.json();

        if (map.getLayer(INDIA_LINE_LAYER_ID)) map.removeLayer(INDIA_LINE_LAYER_ID);
        if (map.getLayer(INDIA_FILL_LAYER_ID)) map.removeLayer(INDIA_FILL_LAYER_ID);
        if (map.getSource(INDIA_SOURCE_ID)) map.removeSource(INDIA_SOURCE_ID);

        map.addSource(INDIA_SOURCE_ID, {
          type: "geojson",
          data: geojson,
        });

        map.addLayer({
          id: INDIA_FILL_LAYER_ID,
          type: "fill",
          source: INDIA_SOURCE_ID,
          paint: {
            "fill-color": "#ff2d2d",
            "fill-opacity": 0.08,
          },
        });

        map.addLayer({
          id: INDIA_LINE_LAYER_ID,
          type: "line",
          source: INDIA_SOURCE_ID,
          paint: {
            "line-color": "#ff2d2d",
            "line-opacity": 1,
            "line-width": [
              "interpolate",
              ["exponential", 1.2],
              ["zoom"],
              2,
              1.8,
              6,
              3,
              10,
              4.5,
              22,
              8,
            ],
          },
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
        });
      } catch {
        // Ignore bad/missing data so the base map still works.
      }
    };

    void addIndiaOverlay();

    return () => {
      if (!map) return;
      if (map.getLayer(INDIA_LINE_LAYER_ID)) map.removeLayer(INDIA_LINE_LAYER_ID);
      if (map.getLayer(INDIA_FILL_LAYER_ID)) map.removeLayer(INDIA_FILL_LAYER_ID);
      if (map.getSource(INDIA_SOURCE_ID)) map.removeSource(INDIA_SOURCE_ID);
    };
  }, [map, isLoaded]);

  return null;
}

export default function OpenFreeMapPage() {
  return (
    <div className="dark h-screen w-full bg-background text-foreground relative">
      <Map
        center={[74.7973, 34.0837]}
        zoom={6}
        theme="dark"
        styles={{
          dark: OPENFREEMAP_DARK_STYLE,
          light: OPENFREEMAP_DARK_STYLE,
        }}
      >
        <CountryBorderStyler />
        <IndiaBoundaryFromInJson />
        <MapControls showZoom={true} showCompass={true} showFullscreen={true} />
      </Map>

      <div className="absolute top-4 left-4 right-4 md:right-auto md:max-w-md rounded-xl border border-white/10 bg-black/70 backdrop-blur-md p-4 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-white/60">Tile Provider</p>
            <h1 className="text-lg font-semibold text-white">OpenFreeMap (Dark)</h1>
            <p className="text-sm text-white/70 mt-1">
              India boundary overlay loads from <code>/data/in.json</code>.
              Base country borders are still red but de-emphasized.
            </p>
            <code className="mt-2 inline-block text-xs text-white/70">
              https://tiles.openfreemap.org/styles/dark
            </code>
          </div>
        </div>

        <div className="mt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to main map
          </Link>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 rounded-md border border-white/15 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
        <code className="text-xs text-white/70">/openfreemap</code>
      </div>
    </div>
  );
}
