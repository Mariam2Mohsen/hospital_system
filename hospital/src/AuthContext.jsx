// src/AuthContext.jsx

import React, { createContext, useContext, useState, useEffect } from 'react';
import { setAuthToken } from './utils/strapi';

// Create the context
const AuthContext = createContext(null);

// Custom hook to use the context
export const useAuth = () => useContext(AuthContext);

// Provider component
export const AuthProvider = ({ children }) => {
    // Initialize state from localStorage for persistence
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('user');
        try {
            return storedUser ? JSON.parse(storedUser) : null;
        } catch (e) {
            console.error("Could not parse stored user data:", e);
            return null;
        }
    });

    // Restore auth token on mount
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (token && user) {
            setAuthToken(token);
        }
    }, []);

    // Save user state to localStorage whenever it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
            if (user.jwt) {
                setAuthToken(user.jwt);
            }
        } else {
            localStorage.removeItem('user');
            localStorage.removeItem('authToken');
            localStorage.removeItem('doctorId');
            setAuthToken(null);
        }
    }, [user]);

    /**
     * Login function - stores complete user data
     * @param {string} jwt - JWT token from Strapi
     * @param {string} role - 'patient' or 'doctor'
     * @param {Object} userData - Full user object from Strapi
     * @param {number|null} doctorId - Doctor ID if user is a doctor
     */
    const login = (jwt, role, userData = null, doctorId = null) => {
        const newUser = {
            isAuthenticated: true,
            jwt,
            role: role,
            isDoctor: role === 'doctor',
            isPatient: role === 'patient',
            // Store additional user data
            id: userData?.id,
            username: userData?.username,
            email: userData?.email,
            doctorId: doctorId,
        };
        setUser(newUser);

        // Store doctor ID separately for easy access
        if (doctorId) {
            localStorage.setItem('doctorId', doctorId);
        }
    };

    const logout = () => {
        setUser(null);
        setAuthToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('authToken');
        localStorage.removeItem('doctorId');
    };

    const value = {
        user,
        isAuthenticated: !!user,
        isDoctor: user?.isDoctor || false,
        isPatient: user?.isPatient || false,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};