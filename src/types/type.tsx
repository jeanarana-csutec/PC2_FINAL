export interface LoginCredentials{
    username: string;
    password: string;
}

export interface RegisterCredentials extends LoginCredentials{
    fullName: string;
    email:string;
}
export interface AuthResponse{
    token: string;
}
export interface AuthContextType{
    token: string | null,
    login: (data:LoginCredentials) => Promise<void>;
    register: (data:RegisterCredentials) => Promise<void>;
    logout: ()=> void;
    isAuthenticated: boolean;
    loading: boolean;
    error:string;
}
export interface ApiErrorResponse{
    message?: string,
    error?: string,
    status?: string,
}

export interface product{
    id: number;
    name: string;
    description: string;
    category: string;
    price: number;
    stock: number;
    imageUrl: string;
    availability: "DISPONIBLE" | "AGOTADO" | "PRÓXIMAMENTE"
}

export interface ProductResponse{
    content: product[]
    size: number;
    page: number;
}