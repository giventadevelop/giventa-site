'use client';

import React from 'react';

export function EventMapsLink({
  location,
  className = 'flex-shrink-0 w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center hover:scale-110 transition-transform duration-300 text-green-600',
}: {
  location: string;
  className?: string;
}) {
  const query = (location || '').trim();
  if (!query) return null;

  return (
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title="Open in Google Maps"
      aria-label="Open location in Google Maps"
      onClick={(event) => event.stopPropagation()}
    >
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
        />
      </svg>
    </a>
  );
}
