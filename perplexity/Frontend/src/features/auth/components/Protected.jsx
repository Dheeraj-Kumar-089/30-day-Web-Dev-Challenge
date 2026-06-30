import React from 'react'
import {useSelector} from "react-redux"
import {Navigate} from "react-router"

const Protected = ({children}) => {

    const user = useSelector((state) => state.auth.user);  // getting the user from the redux store, if the user is not logged in, then the user will be null
    const loading = useSelector((state) => state.auth.loading); 

    if(loading){
        return <div>Loading...</div>
    }

    if(!user){
        return <Navigate to="/login" replace />  // if the user is not logged in, then redirect to the login page
        // here replace means that the user will not be able to go back to the previous page after logging in, because the previous page is replaced by the login page in the history stack
    }
  return children;  // if the user is logged in, then render the children components
}

export default Protected
