import useAuth from '../hook/useAuth'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'
import productService from '../services/productsService'
import type { productResponse, ProductResponse } from '../types/type' 
import React from 'react'
import axios from 'axios'
function DashboardPage() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const[products,setProducts] = React.useState<productResponse[]>([]);
    const[page,setPage] = React.useState(0);
    const[loading, setLoading] = React.useState(false);
    const [error,setError]=React.useState("");
    const size = 10
    const loadProducts=React.useCallback(async():Promise<void>=>{
        try{
            setLoading(true);
            setError("")
            const response = await productService.getProducts(page,size);
            setProducts(response.content);
        } catch(error:unknown){
            if(axios.isAxiosError(error)){
                if(!error.response){
                    setError("No hay respuesta del servidor :(")
                }
            }else {
                setError("error");
            }
        }finally {
            setLoading(false);
        }
    },[page]);
    React.useEffect(()=> {void loadProducts()},[loadProducts]);

    const handleView = (id:number): void =>{
        navigate(`products/${id}`)
    }
    const handlePrevious = (): void =>{
        setPage((p)=>p-1)
    }
    const handleNext = (): void =>{
        setPage((p)=>p+1)
    }
    return (
        <main className = "min-h-screen by-base-200 p-6">
            <h1 className = "text-3xl font-bold">
                Productos
            </h1>
            <div className = "felx gap-2">
                <Button type = "button" variant='error' onClick={logout}>Cerrar sesion</Button>
                </div>
            {!loading && !error && products.length===0 &&(
            <div className = "alert">
            <span>No hay</span>
            </div>
        )}    
        {!loading && products.length >0 && (
            <>
            </>
        )}
        </main>
    )
}

export default DashboardPage;
