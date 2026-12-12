import React from 'react';
import { ExternalLink, Home, MapPin } from 'lucide-react';
import { VENUE_COORDS, type InviteContent } from '../data/inviteData';

interface VenueMapCardProps {
  copy: InviteContent['venue'];
}

export const VenueMapCard: React.FC<VenueMapCardProps> = ({ copy }) => {
  const { lat, lng, query, homeQuery } = VENUE_COORDS;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.02}%2C${lat - 0.015}%2C${lng + 0.02}%2C${lat + 0.015}&layer=mapnik&marker=${lat}%2C${lng}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  const homeMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(homeQuery)}`;

  return (
    <div className="mx-auto w-full max-w-sm space-y-5">
      <div>
        <p className="font-serif text-lg font-semibold text-[#3B332B]">
          {copy.name}
        </p>
        <p className="mt-0.5 text-sm text-[#6C6053]">{copy.address}</p>

        <div className="mt-4 overflow-hidden rounded-lg border border-[#CFC0A4] bg-[#EFE6D6] shadow-sm">
          <div className="relative h-52 w-full bg-[#E5DEC9]">
            <iframe
              title={`${copy.name} Map`}
              src={osmEmbedUrl}
              loading="lazy"
              className="h-full w-full border-0 grayscale-[18%] sepia-[14%] contrast-[0.96]"
            />
            <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#CFC0A4] bg-[#FAF6EE]/95 px-2.5 py-1 text-[11px] font-medium text-[#3F593A] shadow-xs">
              <MapPin className="h-3.5 w-3.5 text-[#3F593A]" />
              <span>{copy.name}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D9CCB4] bg-[#F6EFE2] px-3.5 py-2.5 text-xs">
            <span className="text-[#6C6053]">{copy.directionsHint}</span>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#3F593A] transition-colors hover:text-[#31472D]"
            >
              <span>{copy.openMaps}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Pre-Wedding Home Venue Card */}
      <div className="rounded-lg border border-[#D4C6AA] bg-[#FAF6EE]/85 px-4 py-3.5 text-center shadow-xs">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#3F593A] uppercase">
          <Home className="h-3.5 w-3.5" />
          <span>{copy.homeVenueLabel}</span>
        </div>
        <p className="mt-1 font-serif text-base font-semibold text-[#3B332B]">
          {copy.homeVenueName}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#6C6053]">
          {copy.homeVenueAddress}
        </p>
        <a
          href={homeMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#3F593A] underline decoration-[#3F593A]/35 underline-offset-4 transition-colors hover:text-[#31472D]"
        >
          <span>{copy.homeVenueMaps}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};
