// One place that knows where the API lives and how to talk to it.
const BASE_URL = (process.env.REACT_APP_API_URL || 'http://localhost:10000').replace(/\/$/, '');
const TOKEN_KEY = 'blackcats_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const setToken = (token) => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
};

// Returns the parsed response, or throws an Error whose message can be shown to the user.
export const api = async (path, { method = 'GET', body, params } = {}) => {
    const query = params
        ? '?' + new URLSearchParams(Object.entries(params).filter(([, value]) => value !== undefined && value !== '')).toString()
        : '';
    const token = getToken();

    let response;
    try {
        response = await fetch(`${BASE_URL}${path}${query}`, {
            method,
            headers: {
                ...(body && { 'Content-Type': 'application/json' }),
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: body && JSON.stringify(body),
        });
    } catch {
        throw new Error('Could not reach the server. Is the API running?');
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'Something went wrong');
    return data;
};
