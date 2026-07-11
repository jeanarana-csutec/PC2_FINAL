import type { ButtonHTMLAttributes, ReactNode } from "react";
interface BProps extends ButtonHTMLAttributes<HTMLButtonElement>{
    children: ReactNode;
    loading?: boolean;
    variant?: "success" | "primary" | "error" | "neutral";
}

function Button ({children, loading = false, variant = "success", disabled, className = "", ...props}:BProps){
    const variantClasses = {success: "btn-success", primary:"btn-primary", error:"btn-error", neutral:"btn-neutral"};
    return (
        <button className={`btn ${variantClasses[variant]} ${className}`}
        disabled = {disabled || loading} {...props}>
            {loading?(
                <>
                 <span className="loading loading-spinner loading-sm"/> Cargando... 
            </>):(children)}
        </button>);}

export default Button;