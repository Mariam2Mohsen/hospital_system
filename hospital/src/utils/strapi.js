import { strapi } from '@strapi/client';

const BASE_URL = "http://127.0.0.1:1337/api";

// Internal reference to the client
let currentClient = strapi({ baseURL: BASE_URL });

/**
 * Updates the Strapi client with a new auth token or clears it.
 * @param {string|null} token 
 */
export const setAuthToken = (token) => {
    if (token) {
        currentClient = strapi({
            baseURL: BASE_URL,
            auth: token,
        });
        localStorage.setItem('authToken', token);
        console.log('🔐 Strapi Client: Auth token set');
    } else {
        currentClient = strapi({ baseURL: BASE_URL });
        localStorage.removeItem('authToken');
        console.log('🔓 Strapi Client: Auth token removed');
    }
};

// Initialize with existing token from storage if available
const storedToken = localStorage.getItem('authToken');
if (storedToken) {
    setAuthToken(storedToken);
}

/**
 * Proxy to always access the latest client instance.
 * @type {import('@strapi/client').StrapiClient}
 */
const client = new Proxy({}, {
    get: (target, prop) => {
        return currentClient[prop];
    }
});

export default client;
