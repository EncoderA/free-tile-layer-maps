"use client";

import { Map, MapControls } from "@/components/ui/map";
import {
  tileProviders,
  getAdjacentProviders,
  type TileProvider,
} from "@/lib/tile-providers";
import { ChevronLeft, ChevronRight, Layers, Globe } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useCallback, Suspense } from "react";

function TileViewerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSlug = searchParams.get("tile") || "osm-standard";
  const [showGlobe, setShowGlobe] = useState(true);
  const [showList, setShowList] = useState(false);

  const currentProvider = useMemo(() => {
    return (
      tileProviders.find((p) => p.slug === currentSlug) || tileProviders[0]
    );
  }, [currentSlug]);

  const { prev, next } = useMemo(() => {
    return getAdjacentProviders(currentSlug);
  }, [currentSlug]);

  const currentIndex = useMemo(() => {
    return tileProviders.findIndex((p) => p.slug === currentSlug) + 1;
  }, [currentSlug]);

  const navigateTo = useCallback(
    (slug: string) => {
      router.push(`/?tile=${slug}`);
      setShowList(false);
    },
    [router],
  );

  const categoryColors: Record<string, string> = {
    base: "bg-blue-500",
    satellite: "bg-green-500",
    overlay: "bg-purple-500",
  };

  return (
    <div className="h-screen w-full relative">
      {/* Map */}
      <Map
        key={currentProvider.slug}
        center={[74.7973, 34.0837]}
        zoom={6}
        styles={{
          light: currentProvider.style,
          dark: currentProvider.style,
        }}
        projection={showGlobe ? { type: "globe" } : undefined}
      >
        <MapControls showZoom={true} showCompass={true} showFullscreen={true} />
      </Map>

      {/* Header Info Card */}
      <div className="absolute top-4 left-4 right-4 md:left-4 md:right-auto md:max-w-md bg-background/95 backdrop-blur-md rounded-xl border shadow-lg p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`px-2 py-0.5 text-xs font-medium text-white rounded-full ${
                  categoryColors[currentProvider.category]
                }`}
              >
                {currentProvider.category}
              </span>
              <span className="text-xs text-muted-foreground">
                {currentIndex} / {tileProviders.length}
              </span>
            </div>
            <h1 className="text-lg font-bold truncate">
              {currentProvider.name}
            </h1>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {currentProvider.description}
            </p>
            <p className="text-xs text-muted-foreground mt-1 truncate">
              {currentProvider.attribution}
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2 mt-4">
          <button
            onClick={() => prev && navigateTo(prev.slug)}
            disabled={!prev}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="size-4" />
            <span className="text-sm font-medium">Previous</span>
          </button>
          <button
            onClick={() => next && navigateTo(next.slug)}
            disabled={!next}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span className="text-sm font-medium">Next</span>
            <ChevronRight className="size-4" />
          </button>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => setShowGlobe(!showGlobe)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              showGlobe
                ? "bg-primary text-primary-foreground"
                : "bg-secondary hover:bg-secondary/80"
            }`}
          >
            <Globe className="size-4" />
            <span className="text-sm font-medium">Globe</span>
          </button>
          <button
            onClick={() => setShowList(!showList)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              showList
                ? "bg-primary text-primary-foreground"
                : "bg-secondary hover:bg-secondary/80"
            }`}
          >
            <Layers className="size-4" />
            <span className="text-sm font-medium">All Layers</span>
          </button>
        </div>
      </div>

      {/* Tile Layer List Dropdown */}
      {showList && (
        <div className="absolute top-[250px] left-4 right-4 md:right-auto md:w-96 max-h-[calc(100vh-300px)] bg-background/95 backdrop-blur-md rounded-xl border shadow-lg overflow-hidden">
          <div className="p-3 border-b bg-muted/50">
            <h3 className="font-semibold">
              All Tile Layers ({tileProviders.length})
            </h3>
          </div>
          <div className="overflow-y-auto max-h-[calc(100vh-360px)]">
            {["base", "satellite", "overlay"].map((category) => (
              <div key={category}>
                <div className="px-3 py-2 bg-muted/30 border-b sticky top-0">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {category} Maps
                  </span>
                </div>
                {tileProviders
                  .filter((p) => p.category === category)
                  .map((provider) => (
                    <button
                      key={provider.slug}
                      onClick={() => navigateTo(provider.slug)}
                      className={`w-full px-3 py-2 text-left hover:bg-accent transition-colors border-b last:border-b-0 ${
                        provider.slug === currentSlug ? "bg-accent" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">
                          {provider.name}
                        </span>
                        {provider.slug === currentSlug && (
                          <span className="text-xs text-primary font-medium">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {provider.description}
                      </p>
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Slug Display */}
      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border shadow-sm">
        <code className="text-xs font-mono text-muted-foreground">
          /?tile={currentProvider.slug}
        </code>
      </div>

      {/* Keyboard Hints */}
      <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border shadow-sm hidden md:block">
        <p className="text-xs text-muted-foreground">
          🖱️ Ctrl+Drag to rotate • Scroll to zoom
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-full flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      }
    >
      <TileViewerContent />
    </Suspense>
  );
}
