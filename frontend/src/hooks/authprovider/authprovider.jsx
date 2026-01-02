"use client";
import { useContext, createContext, useState, useEffect, useMemo } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ url, children }) => {
    const [token, setToken] = useState(sessionStorage.getItem("accessToken") || null);
    const [user, setUser] = useState(null)
    const [error, setError] = useState(null);

    const globalUrl = useMemo(() => new URL(url ? url : 'http://localhost'), [url])

    useEffect(() => {
        const getUser = async () => {
            try {
                const userPromise = await fetch(`${url}/users/user`, {
                    method: "GET",
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
                const usr = await userPromise.text();
                return JSON.parse(usr);
            } catch (err) {
                console.error(err.message);
            }
        }

        if (!['null', null].includes(token) && !user) {
            getUser().then(res => {
                if (!res?.user) {
                    setUser(null);
                    setToken(null);
                    sessionStorage.setItem("accessToken", null);
                } else {
                    setUser(res.user)
                }
            });
        }
    }, [user, token, url]);

    const loginAction = async (data) => {
        setError(null);
        try {
            const tokenPromise = await fetch(`${url}/auth/login`, {
                method: 'POST',
                headers: {
                    'accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: `${JSON.stringify(data)}`,
            });
            const tokenRes = await tokenPromise.json().then(res => res).catch(err => err.error);
            if (tokenRes.token) {
                setToken(tokenRes.token);
                sessionStorage.setItem("accessToken", tokenRes.token);
                return true;
            } else {
                const { status, error } = tokenRes;
                throw new Error(`Error ${status}: ${error}`);
            }
        } catch (err) {
            console.error(err.message);
            setError("Usuario o contraseña incorrectos.");
            return false;
        }
    };

    const signupAction = async (data) => {
        setError(null);
        try {
            const signupPromise = await fetch(`${url}/auth/register`, {
                method: 'POST',
                headers: {
                    'accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data),
            }).then(res => res.json()).catch(err => err);
            if (signupPromise?.error) {
                console.error(signupPromise.error);
                setError(signupPromise.error);
                return false;
            }
            return true;
        } catch (err) {
            console.error(err.message);
            setError("Por favor ingresa usuario y contraseña.");
            return false;
        }
    };

    const logOut = () => {
        setUser(null);
        setToken(null);
        setError(null);
        sessionStorage.removeItem("accessToken");
    };

    return (
        <AuthContext.Provider value={{ token, user, globalUrl, loginAction, signupAction, logOut, error }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
