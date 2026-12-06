"use client";

import { scaled } from '@/styles/constants';
import styles from './event.module.css';
import buttons from '@/styles/buttons.module.css';
import EventIcon from '@/media/curves/symbols/event.svg';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useDateStore } from '@/context/scene-store';
import { formatDateParam } from '../utils/url-sync';
import type { EventProps } from './event-types';

export type { EventProps } from './event-types';

export const EventCard = ({ id, contentId, date, title, category, description, thumbnail, link }: EventProps) => {
    const targetUrl = contentId ? `/event/${formatDateParam(date)}.${contentId}` : link || '#';
    const targetMode = contentId ? '_self' : '_blank';

    return (
        <Link href={targetUrl} target={targetMode} rel="noopener noreferrer" className={`${styles.event_card} ${buttons.clickable}`} key={id}>
            <div className={styles.event_card_thumbnail_group}>
                <div className={`${styles.event_category_indicator} cat_${category.toLowerCase()}`} />
                <div className={styles.event_card_thumbnail}>
                    {/* <Image src={thumbnail} width={scaled(330)} height={scaled(220)} alt={title} /> */}
                    {thumbnail ? <img src={thumbnail} alt={title} />
                        : <EventIcon className={styles.event_card_thumbnail_placeholder} width={scaled(24)} height={scaled(24)} />
                    }
                </div>
            </div>
            <div className={styles.event_card_body}>
                <div className={styles.event_card_header}>
                    <h3 className={styles.event_title} title={title}>{title}</h3>
                </div>
                <div className={styles.event_card_description}>
                    {description}
                </div>
            </div>
        </Link>
    )
}

export const EventDetails = ({ id, date, title, category, description, thumbnail, link, relatedLinks }: EventProps) => {
    const setSelectedDate = useDateStore((state) => state.setSelectedDate);

    useEffect(() => {
        setSelectedDate(date);
    }, []);

    return (
        <div className={`${styles.event_details} scroll_y`} key={id}>
            <div className={`${styles.event_details_thumbnail}`}>
                {thumbnail ? (
                    <>
                        <div className={styles.img_bg} style={{ backgroundImage: `url(${thumbnail})` }} />
                        <img src={thumbnail} alt={title} />
                        <div className={styles.img_src}>
                            {`Source: `}
                            <Link href={thumbnail} target="_blank" rel="noopener noreferrer">
                                {thumbnail.split('/')[2]}
                            </Link>
                        </div>
                    </>
                ) : (
                    <>
                        <div className={`${styles.img_bg} ${styles.placeholder}`} />
                        <EventIcon width={scaled(32)} height={scaled(32)} />
                    </>
                )
                }
            </div>
            <div className={styles.event_details_body}>
                <div className={` ${styles.event_details_category} cat_${category.toLowerCase()}`}>
                    {category.toUpperCase()}
                </div>
                <div className={styles.event_details_header}>
                    <h3 className={styles.event_title} title={title}>{title}</h3>
                </div>
                <div className={styles.event_details_description}>
                    {description}
                </div>
                {/* <div className={styles.event_details_date}>
                        {date}
                    </div> */}
                <div className={styles.event_details_link_gallery}>
                    {relatedLinks?.map((link, index) => (
                        <Link className={`${styles.event_details_link} ${buttons.clickable}`} key={index} href={link.url} target="_blank" rel="noopener noreferrer">
                            {link.title}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}