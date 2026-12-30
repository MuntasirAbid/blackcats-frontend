import React, { createContext, useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { api, getToken, setToken } from '../api/client';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const queryClient = useQueryClient();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore the session after a page reload.
    useEffect(() => {
        if (!getToken()) {
            setLoading(false);
            return;
        }
        api('/auth/me')
            .then(({ data }) => setUser(data))
            .catch(() => setToken(null))
            .finally(() => setLoading(false));
    }, []);

    const startSession = ({ token, data }) => {
        // Cached lists belong to the previous account.
        queryClient.clear();
        setToken(token);
        setUser(data);
        setLoading(false);
        return data;
    };

    const createUser = (profile) => {
        setLoading(true);
        return api('/auth/register', { method: 'POST', body: profile })
            .then(startSession)
            .catch((error) => {
                setLoading(false);
                throw error;
            });
    };

    const logIn = (email, password) => {
        setLoading(true);
        return api('/auth/login', { method: 'POST', body: { email, password } })
            .then(startSession)
            .catch((error) => {
                setLoading(false);
                throw error;
            });
    };

    const logOut = () => {
        queryClient.clear();
        setToken(null);
        setUser(null);
    };

    const authInfo = { user, loading, createUser, logIn, logOut, setLoading };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
