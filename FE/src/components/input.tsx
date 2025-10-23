import type React from "react"

interface InputType {
    placeholder: string,
    icons: React.ReactElement,
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const InputUser = ({placeholder, icons, onChange}: InputType)=> {

    return (
        <>
        <div className="flex items-center relative">
            {icons}
            <input 
            type="text" 
            className="input-login" 
            placeholder={placeholder} 
            onChange={onChange}/>
        </div>
        </>
    )
}