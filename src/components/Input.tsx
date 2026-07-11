import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement>{
    label?: string,
    error?: string,
}

function Input ({label, error, className = "", ...p}:InputProps){
    return (
        <div className = "w-full">
            {label &&(
                <label className = "label">
                    <span className = "label-text">{label}</span>
                </label>
            )}
            <input className={`input input-bordered w-full ${className}`}{...p}/>
            {error&&(
                <p className="mt-1 text-sm text-error">
                    {error}
                </p>
            )}
        </div>
    );
}

export default Input;