export {};

declare global {
    interface Window {
        __initialLoaderTimerId?: number;
    }
}
