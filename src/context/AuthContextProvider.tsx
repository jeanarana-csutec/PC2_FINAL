import React from 'react'
import axios from 'axios'
import {authService} from '../services/authService'
import type { LoginCredentials, RegisterCredentials, ApiErrorResponse } from '../types/type'
import AuthContext from './AuthContext'

interface AuthContextProviderProps{
    children: React.ReactNode;
}

function isTokenValid(token: string): boolean {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        if (!payload.exp) return false
        return payload.exp * 1000 > Date.now()
    } catch {
        return false
    }
}

function AuthContextProvider ({children}:AuthContextProviderProps){
    const [token, setToken] = React.useState<string|null>(() => {
        const stored = localStorage.getItem("token")
        if (stored && isTokenValid(stored)) return stored
        localStorage.removeItem("token")
        return null
    })
    const [loading] = React.useState(false)
    const [error,setError] = React.useState<string>("")

    const login = async(data:LoginCredentials):Promise<void>=>{
        try{
            setError("")
            const response = await authService.login(data)
            if(!response.token){
                throw new Error ("No devolvio token")
            }
            localStorage.setItem('token', response.token)
            setToken(response.token)
        } catch(err:unknown){
            if(axios.isAxiosError<ApiErrorResponse>(err)){
                const status = err.response?.status;
                if(!err.response){
                    setError("No se conectó al servidor")
                }
                else if (status === 402){
                    setError("No se puedo usar")
                }else{
                    setError(err.response.data?.message?? "No se puede entrar al servidor")
                }
            }else if(err instanceof Error){
                setError(err.message)
            }
            else {
                setError ("Ocurrio un problema inesperado")
            }
            throw err}
        };
    const register = async(data:RegisterCredentials):Promise<void>=>{
            try{
                setError("")
                const response = await authService.register(data);
                localStorage.setItem("token",response.token)
                setToken(response.token)
            } catch(err:unknown){
                if(axios.isAxiosError<ApiErrorResponse>(err)){
                const status = err.response?.status;
                if(!err.response){
                    setError("No se conectó al servidor")
                }
                else if (status === 400){
                    setError("Faltan datos a completar")
                }
                else if(status === 409){
                    setError("Ya existe un usuario con esos datos")
                }else{
                    setError(err.response.data?.message?? "No se puede entrar al servidor")
                }
            }else if(err instanceof Error){
                setError(err.message)
            }
            else {
                setError ("Ocurrio un problema inesperado")
            }
            throw err}
            }
    const logout =():void => {localStorage.removeItem('token')
            setToken(null)
        }
        const isAuthenticated = Boolean(token);
        return (
            <AuthContext.Provider
                value = {{
                    token,
                    login,
                    register,
                    logout,
                    isAuthenticated,
                    loading,
                    error,
                }}> {children}
            </AuthContext.Provider>);}
export default AuthContextProvider;
