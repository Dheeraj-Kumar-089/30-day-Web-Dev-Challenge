import { createContext, useEffect, useState } from "react";
import { login, register, getMe } from "./services/auth.api";

export const AuthContext = createContext();


export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);  // starting me koi bhi user logged in nhi rhega isliye null
    const [loading, setLoading] = useState(false);

    

    return (
        //these all four functions/variable will be passed to the Auth Context Variable
        <AuthContext.Provider value={{ user, loading, setUser, setLoading }}> 
            {children}
        </AuthContext.Provider>
    );

}