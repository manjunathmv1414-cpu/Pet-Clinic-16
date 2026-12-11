import React, { useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function ClinicMarkerWithInfo() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setInfoOpen(false);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        onClick={handleMarkerClick}
        title={CLINIC_INFO.legalName}
      >
        <Pin background="#D98268" borderColor="#123C43" glyphColor="#202B2C" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={260}>
          <div className="p-1 text-ink font-sans">
            <p className="font-display font-semibold text-sm text-midnight mb-0.5">
              {CLINIC_INFO.legalName}
            </p>
            <p className="text-xs text-ink-muted leading-snug mb-2">
              {CLINIC_INFO.fullAddress}
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-midnight underline hover:text-terracotta-dark"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapFallbackCard() {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.fullAddress
  )}`;

  return (
    <div className="relative w-full h-[380px] lg:h-[440px] rounded-2xl overflow-hidden border border-midnight/15 bg-gradient-to-br from-aqua via-porcelain to-pistachio/50 flex flex-col justify-between p-6 sm:p-8">
      {/* Architectural Grid Overlay */}
      <svg
        viewBox="0 0 600 400"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
        aria-hidden="true"
      >
        <defs>
          <pattern id="clinic-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#123C43" strokeWidth="0.6" strokeOpacity="0.35" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill="url(#clinic-grid)" />
        <path
          d="M 0 185 Q 220 165 340 215 T 600 180"
          fill="none"
          stroke="#123C43"
          strokeWidth="4"
          strokeOpacity="0.22"
        />
        <path
          d="M 290 0 L 315 400"
          fill="none"
          stroke="#123C43"
          strokeWidth="3"
          strokeOpacity="0.2"
        />
        <circle cx="305" cy="202" r="42" fill="#D98268" fillOpacity="0.16" />
        <circle cx="305" cy="202" r="14" fill="#D98268" stroke="#123C43" strokeWidth="2.5" />
      </svg>

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="bg-porcelain/95 backdrop-blur-sm border border-midnight/12 rounded-xl px-4 py-3 max-w-xs">
          <p className="text-xs font-medium text-ink-muted mb-0.5">
            North Seattle · Green Lake Corridor
          </p>
          <p className="font-display font-semibold text-base text-midnight">
            {CLINIC_INFO.legalName}
          </p>
          <p className="text-sm text-ink mt-0.5">{CLINIC_INFO.fullAddress}</p>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-midnight bg-porcelain/90 border border-midnight/12 rounded-lg px-3 py-1.5 tabular-nums">
          <MapPin className="w-3.5 h-3.5 text-terracotta-dark" aria-hidden="true" />
          47.6612° N, 122.3472° W
        </span>
      </div>

      <div className="relative z-10 bg-midnight text-porcelain rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-pistachio">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open Mon–Fri 8:00 AM – 7:00 PM · Sat & Sun Triage</span>
          </div>
          <p className="text-sm text-porcelain/90">{CLINIC_INFO.parkingNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-porcelain/30 text-porcelain text-xs font-medium hover:bg-porcelain/10 transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            Call Reception
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-terracotta text-ink text-xs font-semibold hover:bg-terracotta-dark hover:text-porcelain transition-colors whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}

function InteractiveMapViewport() {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return <MapFallbackCard />;
  }

  return (
    <div className="relative w-full h-[380px] lg:h-[440px] rounded-2xl overflow-hidden border border-midnight/15 bg-aqua/40">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={CLINIC_INFO.coordinates}
        defaultZoom={15}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      >
        <ClinicMarkerWithInfo />
      </GoogleMap>
    </div>
  );
}

export function ClinicMap() {
  if (!GOOGLE_MAPS_API_KEY) {
    return <MapFallbackCard />;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={['marker']}
      language="en"
      region="US"
    >
      <InteractiveMapViewport />
    </APIProvider>
  );
}
