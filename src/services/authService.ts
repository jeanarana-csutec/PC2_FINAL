import api from '../api/api'
import * as tipos from '../types/type'
export const  authService = {
    login: async (data:tipos.LoginCredentials): Promise<tipos.AuthResponse> =>{
        const response = await api.post<tipos.AuthResponse> ("auth/login",data)
        return response.data
    },
    register: async (data:tipos.RegisterCredentials): Promise<tipos.AuthResponse> =>{
        const response = await api.post<tipos.AuthResponse> ("auth/register",data)
        return response.data
    },
}

export default authService