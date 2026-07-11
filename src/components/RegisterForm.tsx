import React from 'react'
import axios from 'axios'
import {Link, useNavigate} from 'react-router-dom'
import useAuth from '../hook/useAuth'
import Input from '../components/Input'
import Button from '../components/Button'
import type { RegisterCredentials } from '../types/type'

function RegisterForm(){
    const navigate = useNavigate();
    const {register}= useAuth();
    const [form,setForm] = React.useState<RegisterCredentials>({
        username:"",
        password:"",
        email: "",
        fullName: "",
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
        if(!form.username || !form.password || !form.email || !form.fullName){
            setErrorForm("Todos los campos son obligatorios");
            return;
        }
        try{
             setLoading(true);
             await register(form);
             navigate ("/login");
        }catch(error:unknown){
            if (axios.isAxiosError(error)){
                const status = error.response?.status;
                if(!error.response){
                    setErrorForm("No hay respuesta del servidor. Verificá tu conexión.")
                }
                else if( status === 409){
                    setErrorForm("Ya existe un usuario con esos datos")
                }
                else if(status === 400){
                    setErrorForm("Datos inválidos. Verificá los campos.")
                }
                else if(status === 500){
                    setErrorForm("Error interno del servidor")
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
                    Registrate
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
                    label= "Nombre completo de usuario"
                    type = "text"
                    name = "fullName"
                    id= "fullName"
                    placeholder = "Ingresa tu nombre completo de usuario"
                    onChange={handleChange}
                    required
                    />
                    <Input
                    label= "Mail"
                    type = "email"
                    name = "email"
                    id= "email"
                    placeholder = "Ingresa tu email"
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
                    ¿Ya tienes una cuenta?{""}<Link to = "/login" className ="link link-primary">
                    Ingresa</Link>
                    </p> 
            </div>
        </div>
    </div>)
};

export default RegisterForm;
