import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { Navigate, useNavigate } from 'react-router'
import { useEffect } from 'react'

const Protected = ({ children }) => { // children is the component that is wrapped by Protected, in this case Home.jsx

    const {
        user, loading
    } = useAuth()
    const navigate = useNavigate()

    if (loading) {
        return <h1>loading</h1>
    }
    
    if (!user) {   // If there is no user, redirect to the login page
        return <Navigate to="/login" />
    }

    return children
}

export default Protected