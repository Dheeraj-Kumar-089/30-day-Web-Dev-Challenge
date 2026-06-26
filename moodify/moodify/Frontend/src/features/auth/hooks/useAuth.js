import {login,register,getMe,logout} from "../services/auth.api.js"
import {useContext} from "react"
import {AuthContext} from "../auth.context.jsx"
import { useEffect } from "react"


export function useAuth() {

    const context = useContext(AuthContext);
    const {user, setUser, loading, setLoading} = context;

    async function handleRegister ({username, email, password}) {
        setLoading(true);
        const data = await register({username, email, password});
        setUser(data.user);
        setLoading(false);
    }

    async function handleLogin ({email, username, password}) {
        setLoading(true);
        const data = await login({email, username, password});
        setUser(data.user);
        setLoading(false);
    }
    async function handleGetMe() {
        setLoading(true);
        const data = await getMe();
        console.log("data.user",data.user);
        setUser(data.user);
        setLoading(false);
    }

    async function handleLogout() {
        setLoading(true);
        const data = await logout();
        setUser(null);
        setLoading(false);
    }

    useEffect(() => {         // Call handleGetMe when the component reloads to check if the user is already logged in
        handleGetMe();
    }, [])

    return ({
        user,
        loading,
        handleRegister,
        handleLogin,
        handleGetMe,
        handleLogout
    })

}