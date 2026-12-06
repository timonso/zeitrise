export interface EventProps {
    id: string;
    contentId?: string;
    date: Date;
    title: string;
    category: string;
    description: string;
    thumbnail: string | null;
    link?: string;
    relatedLinks?: { title: string; url: string }[];
}
