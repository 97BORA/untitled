export {};

declare global {
    interface Window {
        __initialLoaderTimerIds?: number;
    }
}
