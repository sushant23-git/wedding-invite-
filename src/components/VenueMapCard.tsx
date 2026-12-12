import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { VENUE_COORDS, type InviteContent } from '../data/inviteData';

interface VenueMapCardProps {
  copy: InviteContent['venue'];
}

export const VenueMapCard: React.FC<VenueMapCardProps> = ({ copy }) => {
  const { lat, lng, query } = VENUE_COORDS;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.015}%2C${lat - 0.01}%2C${lng + 0.015}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="font-serif text-lg font-semibold text-[#3B332B]">
        {copy.name}
      </p>
      <p className="mt-0.5 text-sm text-[#6C6053]">{copy.address}</p>

      <div className="mt-4 overflow-hidden rounded-lg border border-[#CFC0A4] bg-[#EFE6D6] shadow-sm">
        <div className="relative h-56 w-full bg-[#E5DEC9]">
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
  );
};
