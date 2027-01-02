import type { EventDetailsDTO, EventMediaDTO } from '@/types';

/** Same shape as `useEventsData` / `useFilteredEvents` input */
export interface EventWithMedia {
  event: EventDetailsDTO;
  media: EventMediaDTO[];
}

/** One featured card: event + chosen media row */
export interface FeaturedEventWithMedia {
  event: EventDetailsDTO;
  media: EventMediaDTO;
}

export const MAX_FEATURED_EVENTS_HOMEPAGE = 3;
/** Homepage Live strip. Extra live events stay out of Featured / Upcoming. */
export const MAX_LIVE_EVENTS_HOMEPAGE = 2;

/**
 * Featured strip logic (must match `useFilteredEvents` / `featured` case).
 * Picks media with `isFeaturedEventImage`, respects `startDisplayingFromDate` vs today.
 */
export function computeFeaturedEventsFromMedia(eventsWithMedia: EventWithMedia[]): FeaturedEventWithMedia[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const results: FeaturedEventWithMedia[] = [];

  for (const { event, media } of eventsWithMedia) {
    const filteredMedia = media.filter((mediaItem) => {
      if (!mediaItem.isFeaturedEventImage) return false;
      const displayDateValue = mediaItem.startDisplayingFromDate;
      if (!displayDateValue) return true;
      try {
        const [year, month, day] = displayDateValue.split('-').map(Number);
        const displayDate = new Date(year, month - 1, day);
        displayDate.setHours(0, 0, 0, 0);
        return displayDate <= today;
      } catch {
        return true;
      }
    });

    if (filteredMedia.length > 0) {
      results.push({
        event,
        media: filteredMedia[0],
      });
    }
  }

  return results;
}

type MediaRow = EventMediaDTO & Record<string, unknown>;

function readStringField(row: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

/** Resolve a usable image URL from a media row (camelCase + snake_case). */
export function mediaImageUrl(mediaItem: EventMediaDTO | null | undefined): string | undefined {
  if (!mediaItem) return undefined;
  const row = mediaItem as MediaRow;
  return (
    readStringField(row, 'preSignedUrl', 'pre_signed_url') ||
    readStringField(row, 'fileUrl', 'file_url') ||
    readStringField(
      row,
      'thumbnailPreSignedUrl',
      'thumbnail_pre_signed_url',
      'thumbnailUrl',
      'thumbnail_url'
    ) ||
    undefined
  );
}

/**
 * Live Events card image. Prefer a dedicated live banner, then the homepage
 * hero, then featured / flyer.
 */
export function pickLiveEventMedia(media: EventMediaDTO[]): EventMediaDTO | null {
  const withUrl = media.filter((m) => mediaImageUrl(m));
  if (withUrl.length === 0) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const displayable = withUrl.filter((m) => {
    const displayDateValue = m.startDisplayingFromDate;
    if (!displayDateValue) return true;
    try {
      const [year, month, day] = displayDateValue.split('-').map(Number);
      const displayDate = new Date(year, month - 1, day);
      displayDate.setHours(0, 0, 0, 0);
      return displayDate <= today;
    } catch {
      return true;
    }
  });
  const pool = displayable.length > 0 ? displayable : withUrl;

  return (
    pool.find((m) => m.isLiveEventImage === true) ||
    pool.find((m) => m.isHomePageHeroImage === true) ||
    pool.find((m) => m.isFeaturedEventImage === true) ||
    pool.find((m) => m.eventFlyer === true) ||
    pool[0] ||
    null
  );
}

