import { useState, useEffect } from 'react';
import type { EventDetailsDTO, EventMediaDTO } from '@/types';
import { getTenantId } from '@/lib/env';
import { proxyApiPath } from '@/lib/proxyApiPath';
import { isEventEnded } from '@/lib/homepage/eventLiveWindow';

export interface EventWithMedia {
  event: EventDetailsDTO;
  media: EventMediaDTO[];
}

export interface EventsData {
  events: EventDetailsDTO[];
  eventsWithMedia: EventWithMedia[];
  upcomingEvents: EventDetailsDTO[];
  isLoading: boolean;
  error: string | null;
}

export const useEventsData = (enabled: boolean = true) => {
  const [data, setData] = useState<EventsData>({
    events: [],
    eventsWithMedia: [],
    upcomingEvents: [],
    isLoading: true,
    error: null,
  });

  const eventLocalDate = (dateValue?: string | null): Date | null => {
    if (!dateValue) return null;
    const [year, month, day] = dateValue.split('-').map(Number);
    if (!year || !month || !day) return null;
    const date = new Date(year, month - 1, day);
    date.setHours(0, 0, 0, 0);
    return date;
  };

  // Keep currently running events (start may already be past) through endDate,
  // plus events starting within the next year.
  const isCurrentOrUpcomingEvent = (event: EventDetailsDTO, today: Date): boolean => {
    if (event.isActive === false) return false;
    if (isEventEnded(event)) return false;
    const start = eventLocalDate(event.startDate);
    if (!start) return false;
    const oneYearFromNow = new Date(today);
    oneYearFromNow.setFullYear(today.getFullYear() + 1);
    oneYearFromNow.setHours(23, 59, 59, 999);
    return start <= oneYearFromNow;
  };

  useEffect(() => {
    // Defer API calls until enabled (after page ready + delay)
    if (!enabled) return;

    const fetchEventsData = async () => {
      try {
        setData(prev => ({ ...prev, isLoading: true, error: null }));

        const tenantId = getTenantId();

        // Fetch events (tenant-scoped for homepage)
        let eventsResponse = await fetch(
          proxyApiPath(
            `/api/proxy/event-details?tenantId.equals=${encodeURIComponent(tenantId)}&sort=startDate,asc`
          ),
          { cache: 'no-store' }
        );

        if (!eventsResponse.ok) {
          console.log('Events fetch failed with status:', eventsResponse.status);
          // Try fallback
          try {
            eventsResponse = await fetch(
              proxyApiPath(
                `/api/proxy/event-details?tenantId.equals=${encodeURIComponent(tenantId)}&sort=startDate,desc`
              ),
              { cache: 'no-store' }
            );
            if (!eventsResponse.ok) {
              console.log('Backend unavailable - events not loaded, status:', eventsResponse.status);
              // Set empty data instead of throwing
              setData({
                events: [],
                eventsWithMedia: [],
                upcomingEvents: [],
                isLoading: false,
                error: null,
              });
              return;
            }
          } catch (fallbackErr) {
            console.log('Backend unavailable - events not loaded:', fallbackErr);
            // Set empty data instead of throwing
            setData({
              events: [],
              eventsWithMedia: [],
              upcomingEvents: [],
              isLoading: false,
              error: null,
            });
            return;
          }
        }

        const events: EventDetailsDTO[] = await eventsResponse.json();
        console.log('Successfully fetched events:', events.length);

        // Use the same today date as the filtering logic to ensure consistency
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset time to start of day for consistency
        console.log(`Events Data - Today's date: ${today.toDateString()} (${today.toISOString()})`);

        // Current and upcoming events (endDate on or after today, start within 1 year)
        const upcomingEvents = events.filter((event) => isCurrentOrUpcomingEvent(event, today));

        console.log('Upcoming events in next 1 year:', upcomingEvents.length);

        // Fetch media for all upcoming events
        const eventsWithMedia: EventWithMedia[] = [];

        console.log('=== FETCHING MEDIA FOR UPCOMING EVENTS ===');
        for (const event of upcomingEvents) {
          console.log(`Fetching media for event ${event.id}: ${event.title}`);
          try {
            const mediaResponse = await fetch(
              proxyApiPath(
                `/api/proxy/event-medias?tenantId.equals=${encodeURIComponent(tenantId)}&eventId.equals=${event.id}`
              ),
              { cache: 'no-store' }
            );

            if (mediaResponse.ok) {
              const mediaData = await mediaResponse.json();
              const mediaArray = Array.isArray(mediaData) ? mediaData : (mediaData ? [mediaData] : []);

              eventsWithMedia.push({
                event,
                media: mediaArray
              });
            } else {
              console.log(`Event ${event.id}: Media fetch failed with status ${mediaResponse.status}`);
              eventsWithMedia.push({
                event,
                media: []
              });
            }
          } catch (mediaError) {
            console.log(`Backend unavailable - media not loaded for event ${event.id}:`, mediaError);
            eventsWithMedia.push({
              event,
              media: []
            });
          }
        }

        console.log('Successfully processed events with media:', eventsWithMedia.length);

        setData({
          events,
          eventsWithMedia,
          upcomingEvents,
          isLoading: false,
          error: null,
        });

      } catch (error) {
        console.log('Backend connection error - events data not loaded:', error);
        setData({
          events: [],
          eventsWithMedia: [],
          upcomingEvents: [],
          isLoading: false,
          error: null, // Don't set error state, just log it
        });
      }
    };

    fetchEventsData();
  }, [enabled]);

  return data;
};
