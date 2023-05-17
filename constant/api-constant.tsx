const isProduction = false;

export const API = {
    domain: isProduction
    ? "https://staging.noormatch.app/noormatch/api/v1/"
    : "https://staging.noormatch.app/noormatch/api/v1/",
};
