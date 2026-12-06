'use client';

import { useDateStore } from '@/context/scene-store';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { formatDateParam, parseDateParam } from '@/components/utils/date-utils';

const QUERY_KEY = 'd';

export { formatDateParam, parseDateParam };

export function setURLDate(date: Date) {
    // const params = new URLSearchParams(window.location.search);
    // params.set(QUERY_KEY, formatDateParam(date));
    // const newURL = `${window.location.pathname}?${params.toString()}`;
    // window.history.pushState({}, '', newURL);
    if (window) window.location.hash = formatDateParam(date);
}

export function URLDateSync() {
    // const searchParams = useSearchParams();
    const selectedDate = useDateStore((state) => state.selectedDate);
    const setSelectedDateFromURL = useDateStore(
        (state) => state.setSelectedDateFromURL,
    );
    // const dateParam = searchParams.get(QUERY_KEY);

    useEffect(() => {
        if (!window) return;
        const dateParam = window?.location.hash
            ? window.location.hash.substring(1)
            : null;
        const queryDate = parseDateParam(dateParam);
        if (queryDate) return;
        setURLDate(selectedDate!);
    }, []);

    useEffect(() => {
        const onHashChange = () => {
            if (!window) return;
            const dateParam = window?.location.hash
                ? window.location.hash.substring(1)
                : null;
            const urlDate = parseDateParam(dateParam);
            if (urlDate) {
                if (
                    selectedDate &&
                    selectedDate.getFullYear() === urlDate.getFullYear() &&
                    selectedDate.getMonth() === urlDate.getMonth() &&
                    selectedDate.getDate() === urlDate.getDate()
                ) {
                    return;
                }
                setSelectedDateFromURL(urlDate);
            }
        };

        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, [selectedDate, setSelectedDateFromURL]);
    return null;
}
