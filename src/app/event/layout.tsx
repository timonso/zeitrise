'use client';

import Link from 'next/link';
import styles from './event-page-layout.module.css';
import buttons from '@/styles/buttons.module.css';
import ArrowLeft from '@/media/curves/symbols/arrow_left_filled.svg';
import EventIcon from '@/media/curves/symbols/event.svg';
import ShareIcon from '@/media/curves/symbols/share.svg';
import { scaled } from '@/styles/constants';
import { useUIStore } from '@/context/scene-store';

export default function EventPageLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { setToast } = useUIStore();

    const handleShare = async () => {
        const currentUrl = window.location.href.split('#')[0];
        await navigator.clipboard.writeText(currentUrl);
        const toastMessage = {
            message: 'Link copied to clipboard',
            category: 'info' as const,
        };
        setToast(toastMessage);
    }
    return (
        <div className={styles.event_panel}>
            <div className={styles.event_page_navigation_wrapper}>
                <Link href="/day" className={`${buttons.page_navigation_button} ${buttons.clickable}`}>
                    <ArrowLeft height={scaled(16)} />
                    Back
                </Link>
                <EventIcon width={scaled(20)} height={scaled(20)} />
                <button onClick={handleShare} className={`${buttons.page_navigation_button} ${buttons.clickable}`}>
                    <ShareIcon height={scaled(16)} />
                    Share
                </button>
            </div>
            {children}
        </div>
    );
}