'use client';

import React, { useEffect, useState } from 'react';
import { dateToDecade, EventCategory, useDateStore, useEventFilterStore, useEventStore, useNavigationStore } from '@/context/scene-store';
import styles from './day.module.css';
import buttons from '@/styles/buttons.module.css';
import loading from '@/styles/loading.module.css';

import StackLoop from '../../media/curves/animated/stack_loop_scale.svg';
import ArrowRight from '../../media/curves/symbols/arrow_right_dot.svg';
import Cross from '@/media/curves/symbols/cross.svg';
import FilterAll from '@/media/curves/symbols/filter_all.svg';
import { scaled } from '@/styles/constants';
import { EventCard, EventProps } from '@/components/content/event';
import { fetchDayEvents } from '@/components/utils/event-queries';


const EventFilter = () => {
    const availableCategories: EventCategory[] = [EventCategory.Events, EventCategory.People, EventCategory.Movies, EventCategory.Music, EventCategory.Literature];
    const { selectedCategories, setSelectedCategories } = useEventFilterStore();
    const someCategoriesSelected = selectedCategories.length < availableCategories.length;

    const toggleAllCategories = () => {
        if (someCategoriesSelected) {
            setSelectedCategories(availableCategories);
        } else {
            setSelectedCategories([]);
        }
    }

    return (
        <div className={styles.event_filter_wrapper}>
            <div className={styles.event_filter_header}>
                Filter entries by category:
            </div>
            <div className={`${styles.chip_wrapper}`}>
                <div className={`${styles.category_chip} ${buttons.clickable} ${styles.toggle_all} ${!someCategoriesSelected ? styles.selected : ''}`} onClick={toggleAllCategories}>
                    <FilterAll width={scaled(14)} />
                </div>
                <div className={styles.chip_separator} />
                <div className={`${styles.event_filter_categories} scroll_x fade_x`}>
                    {availableCategories.map((category) => (
                        <CategoryChip key={category} category={category} />
                    ))}
                </div>
            </div>
        </div>
    )
}

const CategoryChip = ({ category }: { category: EventCategory }) => {
    const { selectedCategories, toggleCategory } = useEventFilterStore();
    const isSelected = selectedCategories.includes(category)
    const className = `${styles.category_chip} ${buttons.clickable} cat_${category.toLowerCase()} ${isSelected ? styles.selected : ''}`;

    return (
        <div className={className} onClick={() => toggleCategory(category)}>
            <div className={`${styles.category_dot} cat_${category.toLocaleLowerCase()}`} />
            <div>{category}</div>
        </div>
    )
}

const YearDrawer = ({ year }: { year: number }) => {
    const [isFocused, setIsFocused] = useState(false)
    const { selectedDate } = useDateStore();

    const { selectedCategories } = useEventFilterStore();
    const { events } = useEventStore();

    const yearElements = events.filter(event => event.date.getFullYear() === year);
    const filteredEvents = yearElements.filter(event => selectedCategories.includes(event.category as EventCategory));

    const eventElements = filteredEvents.map(event => (
        <EventCard key={event.id} {...event} />
    ));

    const elementCount = filteredEvents.length;

    useEffect(() => {
        if (selectedDate) setIsFocused(elementCount > 0 && selectedDate && selectedDate.getFullYear() === year);
    }, [selectedDate, year, elementCount]);

    const focusedClassName = isFocused ? styles.focused : '';
    const emptyClassName = elementCount === 0 ? styles.empty : '';

    return (
        <div className={`${styles.year_drawer_wrapper} ${focusedClassName}`}>
            <div className={`${styles.year_drawer_header} ${emptyClassName} ${focusedClassName}`} onClick={() => setIsFocused(!isFocused)}>
                <div className={styles.header_left}>
                    <div className={styles.arrow_icon}>
                        <ArrowRight width={scaled(18)} fill="currentColor" />
                    </div>
                    <div className={styles.header_text}>
                        {year}
                    </div>
                </div>
                {elementCount > 0 && (
                    <div className={styles.event_counter}>
                        {elementCount}
                    </div>
                )}
            </div>
            {isFocused && (
                <div className={styles.year_drawer_content}>
                    {...eventElements}
                </div>
            )}
        </div>
    )
}

const DecadeAccordion = ({ decade }: { decade: number }) => {
    const drawers: React.ReactNode[] = [];

    for (let year = decade; year < decade + 10; year++) {
        drawers.push(<YearDrawer key={year} year={year} />);
    }

    return (
        <div className={`${styles.decade_accordion} scroll_y`}>
            {...drawers.reverse()}
        </div>
    )
}

export default function Day() {
    const { setEvents } = useEventStore();
    const { selectedDate } = useDateStore();
    const { setCurrentMode } = useNavigationStore();
    const { currentDecade } = useDateStore();
    const [eventsLoaded, setEventsLoaded] = useState(false);

    useEffect(() => {
        setCurrentMode('DAY');
    }, []);

    useEffect(() => {
        if (selectedDate) {
            setEventsLoaded(false);
            fetchDayEvents(selectedDate).then((events) => {
                setEvents(events);
                setEventsLoaded(true);
            })
        }
    }, [selectedDate]);

    return (
        eventsLoaded
            ? (
                <div className={styles.day_panel}>
                    <EventFilter />
                    <DecadeAccordion decade={currentDecade} />
                </div>
            )

            : (
                <div className={styles.loading_panel}>
                    <StackLoop width={scaled(128)} fill="currentColor" className={loading.stack_loading_icon} />
                </div>
            ));
}
