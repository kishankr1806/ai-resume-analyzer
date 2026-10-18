import React from 'react'
import { useAuth } from '../hooks/useAuth'
import {Navigate} from 'react-router'

const ProtectedRoute = ({children}) => {
    const { Loading, User }=useAuth()
    
    if(Loading){
        return (<main><h1>Loading...</h1></main>)
    }
    if(!User){
        return <Navigate to="/login" replace />;
    }
    return (
        children
    )
}

export default ProtectedRoute
