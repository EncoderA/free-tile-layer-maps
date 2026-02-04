import type { StyleSpecification } from "maplibre-gl";

export interface TileProvider {
  slug: string;
  name: string;
  description: string;
  category: "base" | "overlay" | "satellite";
  style: StyleSpecification;
  attribution: string;
  requiresKey?: boolean;
}

// Helper to create a raster style specification
function createRasterStyle(
  name: string,
  tiles: string[],
  attribution: string,
  tileSize: number = 256,
): StyleSpecification {
  return {
    version: 8,
    name,
    sources: {
      "raster-tiles": {
        type: "raster",
        tiles,
        tileSize,
        attribution,
      },
    },
    layers: [
      {
        id: "raster-layer",
        type: "raster",
        source: "raster-tiles",
        minzoom: 0,
        maxzoom: 22,
      },
    ],
  };
}

export const tileProviders: TileProvider[] = [
  // ==================== OSM & VARIANTS ====================
  {
    slug: "osm-standard",
    name: "OpenStreetMap Standard",
    description: "The default OpenStreetMap tile layer",
    category: "base",
    attribution: "© OpenStreetMap contributors",
    style: createRasterStyle(
      "OpenStreetMap",
      ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      "© OpenStreetMap contributors",
    ),
  },
  {
    slug: "osm-de",
    name: "OpenStreetMap DE",
    description: "German style OpenStreetMap with localized names",
    category: "base",
    attribution: "© OpenStreetMap contributors",
    style: createRasterStyle(
      "OpenStreetMap DE",
      ["https://tile.openstreetmap.de/{z}/{x}/{y}.png"],
      "© OpenStreetMap contributors",
    ),
  },
  {
    slug: "osm-fr",
    name: "OpenStreetMap France",
    description: "French style with priority to French names",
    category: "base",
    attribution: "© OpenStreetMap France",
    style: createRasterStyle(
      "OpenStreetMap FR",
      ["https://a.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"],
      "© OpenStreetMap France",
    ),
  },
  {
    slug: "osm-hot",
    name: "Humanitarian (HOT)",
    description: "Humanitarian focused map style by HOT",
    category: "base",
    attribution: "© Humanitarian OpenStreetMap Team",
    style: createRasterStyle(
      "Humanitarian",
      ["https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"],
      "© Humanitarian OpenStreetMap Team",
    ),
  },

  // ==================== CARTO ====================
  {
    slug: "carto-positron",
    name: "Carto Positron",
    description: "Light, elegant basemap perfect for data visualization",
    category: "base",
    attribution: "© CARTO © OpenStreetMap contributors",
    style: createRasterStyle(
      "Carto Positron",
      [
        "https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
        "https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
        "https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
      ],
      "© CARTO",
    ),
  },
  {
    slug: "carto-dark-matter",
    name: "Carto Dark Matter",
    description: "Dark elegant basemap for night mode or data viz",
    category: "base",
    attribution: "© CARTO © OpenStreetMap contributors",
    style: createRasterStyle(
      "Carto Dark Matter",
      [
        "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
        "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
        "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
      ],
      "© CARTO",
    ),
  },
  {
    slug: "carto-voyager",
    name: "Carto Voyager",
    description: "Colorful, detailed basemap with a modern look",
    category: "base",
    attribution: "© CARTO © OpenStreetMap contributors",
    style: createRasterStyle(
      "Carto Voyager",
      [
        "https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
        "https://b.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
        "https://c.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
      ],
      "© CARTO",
    ),
  },

  // ==================== STAMEN (via Stadia) ====================
  {
    slug: "stamen-toner",
    name: "Stamen Toner",
    description: "High contrast black & white map",
    category: "base",
    attribution: "© Stamen Design © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stamen Toner",
      ["https://tiles.stadiamaps.com/tiles/stamen_toner/{z}/{x}/{y}.png"],
      "© Stamen Design",
    ),
  },
  {
    slug: "stamen-toner-lite",
    name: "Stamen Toner Lite",
    description: "Lighter version of Stamen Toner",
    category: "base",
    attribution: "© Stamen Design © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stamen Toner Lite",
      ["https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}.png"],
      "© Stamen Design",
    ),
  },
  {
    slug: "stamen-watercolor",
    name: "Stamen Watercolor",
    description: "Beautiful artistic watercolor style map",
    category: "base",
    attribution: "© Stamen Design © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stamen Watercolor",
      ["https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg"],
      "© Stamen Design",
    ),
  },
  {
    slug: "stamen-terrain",
    name: "Stamen Terrain",
    description: "Terrain map with hillshading and natural colors",
    category: "base",
    attribution: "© Stamen Design © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stamen Terrain",
      ["https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}.png"],
      "© Stamen Design",
    ),
  },

  // ==================== STADIA ====================
  {
    slug: "stadia-smooth",
    name: "Stadia Alidade Smooth",
    description: "Clean, smooth basemap by Stadia Maps",
    category: "base",
    attribution: "© Stadia Maps © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stadia Smooth",
      ["https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}.png"],
      "© Stadia Maps",
    ),
  },
  {
    slug: "stadia-smooth-dark",
    name: "Stadia Alidade Smooth Dark",
    description: "Dark version of Stadia Smooth",
    category: "base",
    attribution: "© Stadia Maps © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stadia Smooth Dark",
      [
        "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}.png",
      ],
      "© Stadia Maps",
    ),
  },
  {
    slug: "stadia-outdoors",
    name: "Stadia Outdoors",
    description: "Outdoor-focused map with terrain details",
    category: "base",
    attribution: "© Stadia Maps © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stadia Outdoors",
      ["https://tiles.stadiamaps.com/tiles/outdoors/{z}/{x}/{y}.png"],
      "© Stadia Maps",
    ),
  },
  {
    slug: "stadia-osm-bright",
    name: "Stadia OSM Bright",
    description: "Bright, colorful OSM style by Stadia",
    category: "base",
    attribution: "© Stadia Maps © OpenStreetMap contributors",
    style: createRasterStyle(
      "Stadia OSM Bright",
      ["https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}.png"],
      "© Stadia Maps",
    ),
  },

  // ==================== SPECIALTY MAPS ====================
  {
    slug: "opentopomap",
    name: "OpenTopoMap",
    description: "Topographical map with contour lines",
    category: "base",
    attribution: "© OpenTopoMap © OpenStreetMap contributors",
    style: createRasterStyle(
      "OpenTopoMap",
      [
        "https://a.tile.opentopomap.org/{z}/{x}/{y}.png",
        "https://b.tile.opentopomap.org/{z}/{x}/{y}.png",
        "https://c.tile.opentopomap.org/{z}/{x}/{y}.png",
      ],
      "© OpenTopoMap",
    ),
  },
  {
    slug: "cyclosm",
    name: "CyclOSM",
    description: "Bicycle-focused map with cycling infrastructure",
    category: "base",
    attribution: "© CyclOSM © OpenStreetMap contributors",
    style: createRasterStyle(
      "CyclOSM",
      [
        "https://a.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png",
        "https://b.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png",
        "https://c.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png",
      ],
      "© CyclOSM",
    ),
  },

  // ==================== SATELLITE ====================
  {
    slug: "esri-world-imagery",
    name: "ESRI World Imagery",
    description: "High-resolution satellite imagery from ESRI",
    category: "satellite",
    attribution: "© ESRI",
    style: createRasterStyle(
      "ESRI World Imagery",
      [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      "© ESRI",
    ),
  },
  {
    slug: "google-satellite",
    name: "Google Satellite",
    description: "Google Maps satellite imagery (unofficial)",
    category: "satellite",
    attribution: "© Google",
    style: createRasterStyle(
      "Google Satellite",
      [
        "http://mt0.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
        "http://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
        "http://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
        "http://mt3.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
      ],
      "© Google",
    ),
  },
  {
    slug: "google-hybrid",
    name: "Google Hybrid",
    description: "Google satellite with labels overlay",
    category: "satellite",
    attribution: "© Google",
    style: createRasterStyle(
      "Google Hybrid",
      [
        "http://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
        "http://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
      ],
      "© Google",
    ),
  },
  {
    slug: "google-roads",
    name: "Google Roads",
    description: "Google Maps road layer",
    category: "base",
    attribution: "© Google",
    style: createRasterStyle(
      "Google Roads",
      [
        "http://mt0.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
        "http://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
      ],
      "© Google",
    ),
  },
  {
    slug: "google-terrain",
    name: "Google Terrain",
    description: "Google Maps terrain with relief shading",
    category: "base",
    attribution: "© Google",
    style: createRasterStyle(
      "Google Terrain",
      [
        "http://mt0.google.com/vt/lyrs=p&x={x}&y={y}&z={z}",
        "http://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}",
      ],
      "© Google",
    ),
  },

  // ==================== OVERLAY TILES ====================
  {
    slug: "openrailwaymap",
    name: "OpenRailwayMap",
    description: "Railway infrastructure overlay",
    category: "overlay",
    attribution: "© OpenRailwayMap",
    style: createRasterStyle(
      "OpenRailwayMap",
      [
        "https://a.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png",
        "https://b.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png",
        "https://c.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png",
      ],
      "© OpenRailwayMap",
    ),
  },
  {
    slug: "openseamap",
    name: "OpenSeaMap",
    description: "Nautical chart overlay with sea marks",
    category: "overlay",
    attribution: "© OpenSeaMap",
    style: createRasterStyle(
      "OpenSeaMap",
      ["https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"],
      "© OpenSeaMap",
    ),
  },
  {
    slug: "waymarked-hiking",
    name: "Waymarked Trails (Hiking)",
    description: "Hiking routes overlay",
    category: "overlay",
    attribution: "© Waymarked Trails",
    style: createRasterStyle(
      "Waymarked Hiking",
      ["https://tile.waymarkedtrails.org/hiking/{z}/{x}/{y}.png"],
      "© Waymarked Trails",
    ),
  },
  {
    slug: "waymarked-cycling",
    name: "Waymarked Trails (Cycling)",
    description: "Cycling routes overlay",
    category: "overlay",
    attribution: "© Waymarked Trails",
    style: createRasterStyle(
      "Waymarked Cycling",
      ["https://tile.waymarkedtrails.org/cycling/{z}/{x}/{y}.png"],
      "© Waymarked Trails",
    ),
  },
];

// Helper to get provider by slug
export function getProviderBySlug(slug: string): TileProvider | undefined {
  return tileProviders.find((p) => p.slug === slug);
}

// Get next/previous provider
export function getAdjacentProviders(currentSlug: string): {
  prev: TileProvider | null;
  next: TileProvider | null;
} {
  const index = tileProviders.findIndex((p) => p.slug === currentSlug);
  return {
    prev: index > 0 ? tileProviders[index - 1] : null,
    next: index < tileProviders.length - 1 ? tileProviders[index + 1] : null,
  };
}
