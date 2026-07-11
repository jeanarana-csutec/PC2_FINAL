import type {ReactNode} from 'react'
import {Navigate} from 'react-router-dom'
import useAuth from '../hook/useAuth'

interface PProps{
    children: ReactNode;
}

function ProtectedRoute({children}:PProps){
    const {isAuthenticated, loading}= useAuth();

    if(loading){
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        )
    }

    if(!isAuthenticated){
        return <Navigate to="/login" replace />;
    }
    return children;
}
export default ProtectedRoute;
