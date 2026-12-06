import type { EventProps } from '@/components/content/event-types';
import EventPageContent from './page-content';

import type { Metadata } from "next";
import { parseDateParam } from '@/components/utils/date-utils';
import { fetchDayEvents } from '@/components/utils/event-queries';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const [dateStr, eventId] = slug.split('.');
    const date = parseDateParam(dateStr) ?? new Date();
    const events = await fetchDayEvents(date);
    const event = events.find((e) => e.contentId === eventId);

    if (!event) {
        return {
            title: `ZeitRise - Event not found`,
        };
    }

    return {
        title: `ZeitRise - ${event.title} - ${date.toDateString()}`,
        description: event.description,
        openGraph: {
            title: `ZeitRise - ${event.title} - ${date.toDateString()}`,
            description: event.description,
            images: event.thumbnail ? [event.thumbnail] : [],
        },
    };
}

export const sampleEvent: EventProps = {
    id: "1",
    contentId: "Q815436",
    date: new Date(2024, 5, 15),
    title: "Near-Earth asteroid 2002 MN misses the Earth by 75,000 miles",
    category: "Movies",
    description: "Near-Earth asteroid 2002 MN misses the Earth by 75,000 miles (121,000 km), about one-third of the distance between the Earth and the Moon.",
    // thumbnail: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/The_VLT_images_the_very_faint_Near-Earth_Object_2009_FD.jpg/330px-The_VLT_images_the_very_faint_Near-Earth_Object_2009_FD.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL9WkhRG5xjfPB_mfRPDl3qveYrx4QW-ymZLVeUDRe4Q&s=10",
    // thumbnail: '',
    link: "http://en.wikipedia.org/w/index.php?curid=21626",
    relatedLinks: [
        { title: "Wikipedia", url: "http://en.wikipedia.org/w/index.php?curid=21626" },
        { title: "NASA", url: "https://www.nasa.gov" }
    ]
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const [dateStr, eventId] = slug.split('.');

    const date = parseDateParam(dateStr) ?? new Date();
    const events = await fetchDayEvents(date);
    const event = events.find((item) => item.contentId === eventId) ?? null;

    return (
        <EventPageContent event={event} dateStr={dateStr} eventId={eventId} />
    );
}