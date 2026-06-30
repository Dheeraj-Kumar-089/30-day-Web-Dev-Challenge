import { useDispatch } from "react-redux";
import { login, register, getMe } from "../services/auth.api.js";
import { setUser, setLoading, setError } from "../auth.slice.js";
import { useEffect } from "react";



export function useAuth() {
    const dispatch = useDispatch();

    async function handleRegister({ email, username, password }) {
        try {
            dispatch(setLoading(true));   // to use the loading state in the component to show the loading spinner
            const data = await register({ email, username, password }); // user nhi milega because user email verify krne ke baad hi milega

        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Registration failed"));
        } finally {
            dispatch(setLoading(false));
        }
    }

    async function handleLogin({ email, password }) {
        try {
            dispatch(setLoading(true));
            const data = await login({ email, password });
            dispatch(setUser(data.user));  // set the user in the state after successful login
        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Login failed"));
        } finally {
            dispatch(setLoading(false));
        }
    }


    async function handleGetMe() {
        try {
            dispatch(setLoading(true));
            const data = await getMe();
            dispatch(setUser(data.user));  // set the user in the state after successful login
        }catch (error) { 
            dispatch(setError(error.response?.data?.message || "Failed to fetch user details"));
        } finally {
            dispatch(setLoading(false));
        }
    }


    return {
        handleRegister,
        handleLogin,
        handleGetMe,
    }



}