import { useState } from "react";
import { useEmailValidate, useValidateInput } from "../utils/inputValidation";

interface HookType {
    setUsername: (value: string) => void,
    setEmail: (value: string) => void
    setPassword: (value: string) => void
    btnContent: string
    setBtnContent: (value: string) => void
    isValidated: boolean
}

export function useRegisterHook (): HookType {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [btnContent, setBtnContent] = useState('Register')

    const isValidated = useValidateInput({username, email, password}) && useEmailValidate(email)


    return {
        setUsername,
        setEmail,
        setPassword,
        btnContent,
        setBtnContent,
        isValidated
    }
}