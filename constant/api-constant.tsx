const isProduction = false;

export const API = {
    domain: isProduction
    ? "https://staging.noormatch.app/noormatch/api/v1/"
    : "http://45.118.132.204:8081/api/v1/",
};
