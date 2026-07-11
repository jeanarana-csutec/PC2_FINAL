import React from 'react'
import axios from 'axios'
import {Link, useNavigate} from 'react-router-dom'
import useAuth from '../hook/useAuth'
import Input from '../components/Input'
import Button from '../components/Button'
import type { LoginCredentials } from '../types/type'

function LoginForm(){
    const navigate = useNavigate();
    const {login}= useAuth();
    const [form,setForm] = React.useState<LoginCredentials>({
        username:"",
        password:""
    })
    const [errorForm, setErrorForm] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    const handleChange = (e:React.ChangeEvent <HTMLInputElement>):void =>{
        const {name, value} = e.target;
        setErrorForm("");
        setForm((p)=>({...p,[name]:value}));
    }
    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>):Promise<void> => {e.preventDefault();
        setErrorForm("");
        if(!form.username || !form.password){
            setErrorForm("Son necesarios");
            return;
        }
        try{
             setLoading(true);
             await login(form);
             navigate ("/dashboard");
        }catch(error:unknown){
            if (axios.isAxiosError(error)){
                const status = error.response?.status;
                if(!error.response){
                    setErrorForm("No hay respuesta del servidor. Verificá tu conexión.")
                }
                else if( status === 401){
                    setErrorForm("Credenciales incorrectas")
                }
                else if(status === 400){
                    setErrorForm("Datos inválidos")
                }else {
                    setErrorForm(error.response?.data?.message?? "Error interno del servidor")
                }
            }else{
                setErrorForm("Ocurrió un error inesperado")
            }
        } finally {
            setLoading(false);
        }
    }
    return (<div className='auth-container bg-base-200'>
        <div className = "card w-full max-w-sm bg-base-100 shadow-xl">
            <div className = "card-body">
                <h1 className = "card-title justify-center text-2xl">
                    Iniciar Sesion
                </h1>
                {errorForm &&(
                    <div className = "alert alert-error">
                        <span>{errorForm}</span>
                    </div>
                )}
                <form onSubmit={handleSubmit} className = "auth-form">
                    <Input
                    label= "Nombre de usuario"
                    type = "text"
                    name = "username"
                    id= "username"
                    placeholder = "Ingresa tu nombre de usuario"
                    onChange={handleChange}
                    required
                    />
                    <Input
                    label= "Contraseña de usuario"
                    type = "password"
                    name = "password"
                    id= "password"
                    placeholder = "Ingresa tu contraseña"
                    onChange={handleChange}
                    required
                    />
                    <Button 
                    type = "submit"
                    className = "w-full"
                    loading = {loading}
                    variant = "success">Ingresar</Button>
                </form>
                <p className = "mt-4 text-center">
                    ¿No tienes una cuenta?{""}<Link to = "/register" className ="link link-primary">
                    Registrate</Link>
                    </p> 
            </div>
        </div>
    </div>)
};

export default LoginForm