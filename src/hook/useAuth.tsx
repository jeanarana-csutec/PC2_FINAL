import {useContext} from 'react'
import AuthCOntext from '../context/AuthContext'

function useAuth(){
    const ctx = useContext(AuthCOntext)
    if(!ctx){
        throw new Error("useAuth debe usarse dentro del provider")
    }
    return ctx;
}

export default useAuth;