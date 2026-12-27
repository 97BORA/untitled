import { useEffect } from 'react';

export default function PageLoader() {
    useEffect(() => {
        // 초기 로더 타이머 취소
        window.clearTimeout(window.__initialLoaderTimerIds);

        // 전역 속성 제거
        delete window.__initialLoaderTimerIds;

        // 초기 로더 요소 가져오기
        const initialLoader = document.getElementById('initial-loader');

        // 요소가 없거나 이미 숨김 처리된 경우 종료
        if (
            !initialLoader ||
            initialLoader.classList.contains('initial-loader--hidden')
        ) {
            return;
        }

        // 초기 로더가 표시되지 않았다면 즉시 제거
        if (!initialLoader.classList.contains('initial-loader--visible')) {
            initialLoader.remove();
            return;
        }

        // 초기 로더가 표시되었다면 숨김 처리
        initialLoader.classList.remove('initial-loader--visible');
        initialLoader.classList.add('initial-loader--hidden');

        // 300ms 뒤 초기 로더 제거
        window.setTimeout(() => {
            initialLoader.remove();
        }, 300);
    }, []);
}
