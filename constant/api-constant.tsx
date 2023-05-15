const isProduction = false;

export const API = {
    domain: isProduction
    ? "https://staging.noormatch.app/noormatch/api/v1/"
    : "http://45.118.132.204:3000/api/v1/",
};
