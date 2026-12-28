import { dateToDecade } from "@/components/utils/date-utils";
import type { EventProps } from "@/components/content/event-types";
import { EventCategory } from "@/context/scene-store";
const WIKIPEDIA_OTD_URL = "https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/";

interface WikiEvent {
    text: string;
    year: number;
    pages: {
        title: string;
        wikibase_item?: string;
        description: string;
        extract: string;
        thumbnail?: {
            source: string;
        };
        content_urls: {
            desktop: {
                page: string;
            };
        };
    }[];
}

export async function fetchDayEvents(date: Date = new Date()): Promise<EventProps[]> {
        const decade = dateToDecade(date);
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const query = `${WIKIPEDIA_OTD_URL}${month}/${day}`;

        const yearToDecade = (year: number): number => {
            return Math.floor(year / 10) * 10;
        }

        const response = await fetch(query);

        if (!response.ok) {
            console.error(`Failed to fetch events: ${response.statusText}`);
            return [];
        }

        const data: { events: WikiEvent[] } = await response.json();
        console.log("Fetched events:", data);

        const decadeEvents =
            data.events.filter(event => yearToDecade(event.year) === decade)
                .map(event => {
                    const page = event.pages[0];
                    const result: EventProps = {
                        id: `${event.year}-${page.title}`,
                        date: new Date(event.year, month - 1, day),
                        title: event.text,
                        category: EventCategory.Events,
                        description: page.extract,
                        thumbnail: page.thumbnail ? page.thumbnail.source : null,
                        link: page.content_urls.desktop.page,
                        relatedLinks: page.wikibase_item ? [{ title: "Wikipedia", url: page.content_urls.desktop.page }] : [],
                    };
                    if (page.wikibase_item) {
                        result.contentId = page.wikibase_item;
                    }
                    return result;
                });

        return decadeEvents;
    }