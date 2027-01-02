import { useEffect, useMemo, useState } from 'react';
import type { EventDetailsDTO, EventMediaDTO } from '@/types';
import {
  computeFeaturedEventsFromMedia,
  MAX_LIVE_EVENTS_HOMEPAGE,
  pickLiveEventMedia,
} from '@/lib/homepage/featuredEvents';
import { isEventLiveNow } from '@/lib/homepage/eventLiveWindow';
import { collectEventIds, excludeFeaturedByIds } from '@/lib/homepage/homepageEventSlots';
import { useEventsData } from './useEventsData';

export interface EventWithFilteredMedia {
  event: EventDetailsDTO;
  media: EventMediaDTO;
}

export const useFilteredEvents = (filterType: 'hero' | 'live' | 'featured', enabled: boolean = true) => {
  const { eventsWithMedia, isLoading, error } = useEventsData(enabled);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (filterType === 'hero') return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, [filterType]);

  const filteredEvents = useMemo(() => {
    if (isLoading || error) {
      return [];
    }

    const now = new Date(nowMs);

    if (filterType === 'featured') {
      const featured = computeFeaturedEventsFromMedia(eventsWithMedia);
      const liveIds = collectEventIds(
        eventsWithMedia
          .filter(({ event }) => isEventLiveNow(event, now))
          .map(({ event }) => event)
      );
      return excludeFeaturedByIds(featured, liveIds);
    }

    if (filterType === 'live') {
      const results: EventWithFilteredMedia[] = [];
      for (const { event, media } of eventsWithMedia) {
        if (!isEventLiveNow(event, now)) continue;
        const liveMedia = pickLiveEventMedia(media);
        if (liveMedia) {
          results.push({ event, media: liveMedia });
        }
      }
      return results.slice(0, MAX_LIVE_EVENTS_HOMEPAGE);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const results: EventWithFilteredMedia[] = [];

    for (const { event, media } of eventsWithMedia) {
      const filteredMedia = media.filter((mediaItem) => {
        if (mediaItem.isHomePageHeroImage !== true) return false;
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
  }, [eventsWithMedia, isLoading, error, filterType, nowMs]);

  return {
    filteredEvents,
    isLoading,
    error,
  };
};
