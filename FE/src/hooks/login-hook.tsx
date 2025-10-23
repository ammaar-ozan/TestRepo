import { useState } from "react";
import { useValidateInput } from "../utils/inputValidation";

interface HookType {
    email: string,
    password: string,
    setEmail: (value: string) => void,
    setPassword: (value: string) => void,
    isValidated: boolean,
    setBtnContent: (value: string) => void
    buttonContent: string
}
export function useLoginHook (): HookType {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [buttonContent, setBtnContent] = useState('Login')


    const EmailCheck = email.split('@').includes('gmail.com')
    const isValidated = useValidateInput({email, password}) && EmailCheck

    return {
        email, password, setEmail, setPassword,
        isValidated, setBtnContent,
        buttonContent
    }
}