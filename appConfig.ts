type AppConfig = {
    pageLoader: {
        forceInitialPhase: boolean;
    };
};

export const appConfig: AppConfig = {
    pageLoader: {
        // 시작 단계 강제 지정 [ 기본값: false ]
        forceInitialPhase: true,
    },
};
