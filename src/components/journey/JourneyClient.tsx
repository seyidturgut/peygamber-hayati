'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import JourneyHero from '@/components/journey/JourneyHero';
import JourneySection from '@/components/journey/JourneySection';
import TimelineNavigator from '@/components/journey/TimelineNavigator';

type BackgroundVariant = 'night' | 'desert' | 'medina' | 'golden';

interface Stage {
    id: string;
    year: string;
    title: string;
    period: string;
    summary: string;
    wisdomHighlights: string[];
    modernTakeaways: string[];
    backgroundVariant: BackgroundVariant;
}

const stageKeys = [
    'birth',
    'youth',
    'revelation',
    'makkahDawah',
    'hijrahPrep',
    'hijrah',
    'madinah',
    'battles',
    'farewell',
] as const;

export default function JourneyClient() {
    const t = useTranslations('journey');
    const [activeStage, setActiveStage] = useState('birth');

    // Get stages from translations
    const stages: Stage[] = stageKeys.map((key) => ({
        id: t(`stages.${key}.id`),
        year: t(`stages.${key}.year`),
        title: t(`stages.${key}.title`),
        period: t(`stages.${key}.period`),
        summary: t(`stages.${key}.summary`),
        wisdomHighlights: [
            t(`stages.${key}.wisdomHighlights.0`),
            t(`stages.${key}.wisdomHighlights.1`),
            t(`stages.${key}.wisdomHighlights.2`),
        ],
        modernTakeaways: [
            t(`stages.${key}.modernTakeaways.0`),
            t(`stages.${key}.modernTakeaways.1`),
            t(`stages.${key}.modernTakeaways.2`),
        ],
        backgroundVariant: t(`stages.${key}.backgroundVariant`) as BackgroundVariant,
    }));

    const actions = {
        readMore: t('actions.readMore'),
        relatedHadith: t('actions.relatedHadith'),
        relatedVerses: t('actions.relatedVerses'),
    };

    // Track active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = stageKeys.map((key) => document.getElementById(key));
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveStage(stageKeys[i]);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Hero Section */}
            <JourneyHero
                title={t('hero.title')}
                subtitle={t('hero.subtitle')}
                scrollHint={t('hero.scrollHint')}
            />

            {/* Timeline Navigator */}
            <TimelineNavigator
                stages={stages.map((s) => ({ id: s.id, title: s.title, year: s.year }))}
                activeStage={activeStage}
                onStageClick={setActiveStage}
                title={t('timelineNav.title')}
            />

            {/* Journey Sections */}
            {stages.map((stage, index) => (
                <JourneySection
                    key={stage.id}
                    id={stage.id}
                    title={stage.title}
                    year={stage.year}
                    period={stage.period}
                    summary={stage.summary}
                    wisdomHighlights={stage.wisdomHighlights}
                    modernTakeaways={stage.modernTakeaways}
                    backgroundVariant={stage.backgroundVariant}
                    index={index}
                    actions={actions}
                />
            ))}
        </>
    );
}
