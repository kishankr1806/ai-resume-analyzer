import { useContext } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, register, logout, getMe } from "../services/auth.api.js";
export const useAuth = () => {
    const context = useContext(AuthContext);
    const { User, setUser, Loading, setLoading } = context;

    const handleLogin = async ({email,password}) => {
        setLoading(true);
        try{
            const res=await login({email,password});
            setUser(res.user);
        }
        catch(error){
            console.error("Login failed", error);
        }
        finally{
            setLoading(false);
        }
    }
    const handleRegister = async ({username,email,password}) => {
        setLoading(true);
        try{
            const res=await register({username,email,password});
            setUser(res.user);
        }
        catch(error){
            console.error("Register failed", error);
        }
        finally{
            setLoading(false);
        }
    }
    const handleLogout=async() => {
        setLoading(true)
        try{
            const res=await logout();
            setUser(null);
        }
        catch(error){
            console.error("Logout failed", error);
        }
        finally{
            setLoading(false);
        }
    }
    return {User,Loading,handleRegister,handleLogin,handleLogout};
}

