import { useDispatch } from "react-redux";
import { register } from "../api/auth.api";
import { setError, setLoading, setUser } from "../states/auth.slice";




export const useAuth = () => {
    const dispatch = useDispatch();

    async function handleRegister({ email, contact, password, fullname, isSeller=false}) {
        const data = await register({ email, contact, password, fullname, isSeller });
        dispatch(setUser(data.user));
    };


    return {
        handleRegister,
    };


};
