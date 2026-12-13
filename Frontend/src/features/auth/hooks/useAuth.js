import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, register, logout, getMe } from "../services/auth.api.js";

export const useAuth = () => {
    const context = useContext(AuthContext);
    const { User, setUser, Loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        try {
            const data = await login({ email, password });
            setUser(data?.user ?? null);
        }
        catch (error) {
            console.error("Login failed", error);
        }
        finally {
            setLoading(false);
        }
    }
    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        try {
            const data = await register({ username, email, password });
            setUser(data?.user ?? null);
        }
        catch (error) {
            console.error("Register failed", error);
        }
        finally {
            setLoading(false);
        }
    }
    const handleLogout = async () => {
        setLoading(true)
        try {
            const res = await logout();
            setUser(null);
        }
        catch (error) {
            console.error("Logout failed", error);
        }
        finally {
            setLoading(false);
        }
    }
    const fetchUser = async () => {
        try {
            const data = await getMe();
            setUser(data?.user ?? null);
        } catch (err) {
            setUser(null);
            console.error("Failed to fetch user", err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchUser();
    }, [])
    return { User, Loading, handleRegister, handleLogin, handleLogout };
}

