import { useEffect, useState } from 'react';

import { appConfig } from '@root/appConfig';

const {
    // 강제 로딩
    forceInitialPhase,
    // 시작 단계
    initialPhase,

    // 타이머
    loadingTimeMs,
    introTimeMs,
    fadeOutTimeMs,
} = appConfig.pageLoader;

export default function usePageLoader() {
    const [pageLoaderVisible, setPageLoaderVisible] = useState(true);
    const [pageLoaderPhase, setPageLoaderPhase] = useState<typeof initialPhase>(
        () => {
            if (forceInitialPhase) return initialPhase;

            return document.readyState === 'complete' ? 'intro' : 'loading';
        },
    );

    // loading
    useEffect(() => {
        if (pageLoaderPhase !== 'loading') return;

        if (forceInitialPhase) {
            const loadingTimerId = window.setTimeout(() => {
                setPageLoaderPhase('intro');
            }, loadingTimeMs);

            return () => {
                window.clearTimeout(loadingTimerId);
            };
        }

        if (document.readyState === 'complete') {
            const readyTimerId = window.setTimeout(() => {
                setPageLoaderPhase('intro');
            }, 0);

            return () => {
                window.clearTimeout(readyTimerId);
            };
        }

        const handleWindowLoad = () => {
            setPageLoaderPhase('intro');
        };

        window.addEventListener('load', handleWindowLoad);

        return () => {
            window.removeEventListener('load', handleWindowLoad);
        };
    }, [pageLoaderPhase]);

    // intro
    useEffect(() => {
        if (pageLoaderPhase !== 'intro') return;

        const introTimerId = window.setTimeout(() => {
            setPageLoaderPhase('fadeOut');
        }, introTimeMs);

        return () => {
            window.clearTimeout(introTimerId);
        };
    }, [pageLoaderPhase]);

    // fadeOut
    useEffect(() => {
        if (pageLoaderPhase !== 'fadeOut') return;

        const fadeOutTimerId = window.setTimeout(() => {
            setPageLoaderVisible(false);
        }, fadeOutTimeMs);

        return () => {
            window.clearTimeout(fadeOutTimerId);
        };
    }, [pageLoaderPhase]);

    return {
        pageLoaderVisible,
        pageLoaderPhase,
    };
}
