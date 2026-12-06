'use client';

import { EventDetails } from "@/components/content/event";
import type { EventProps } from "@/components/content/event-types";
import { useEventStore } from "@/context/scene-store";

export default function EventPageContent({
    event: serverEvent,
    dateStr,
    eventId,
}: {
    event: EventProps | null;
    dateStr: string;
    eventId: string;
}) {
    const events = useEventStore((state) => state.events);
    const cachedEvent = events.find((e) => e.contentId === eventId);
    const event = cachedEvent ?? serverEvent;

    if (!event) {
        return (
            <div>
                <p>Event not found for date: {dateStr} and event ID: {eventId}</p>
            </div>
        );
    }

    return (
        <div>
            <EventDetails {...event} />
        </div>
    );
}