import { Link, useNavigate } from "react-router-dom"
// Icons
import { EmailIcon, PasswordIcon, UserIcon } from "../icons/Regisrer_Login_IconPack"
// React component
import { Button_Component } from "../utils_components/button"
import { InputUser } from "./input"
import { RegisterOption } from "../utils_components/RegisterOption"
import { useRegisterHook } from "../hooks/register-hook"


export const RegisterBox = () => {

    const {setUsername, setEmail, setPassword, isValidated, btnContent,
    setBtnContent} = useRegisterHook()
    const navigate = useNavigate()

    const handleButton = () => {
        if (isValidated) {
            navigate('/home')
        } else {
            setBtnContent('Please type correctly')
        }
    }

    return (
        <>
        <h1 className="font-semibold text-[1.4em]">Register</h1>
        <p className="text-[rgba(0,0,0,0.5)]">Lets get started</p>
        <InputUser placeholder="Username" icons={<UserIcon />} 
        onChange={(e) => setUsername(e.target.value)}/>
        <InputUser placeholder="Email" icons={<EmailIcon />}
        onChange={(e) => setEmail(e.target.value)}/>
        <InputUser placeholder="Password" icons={<PasswordIcon />}
        onChange={(e) => setPassword(e.target.value)}/>
        <RegisterOption />

        <Button_Component content={btnContent} 
        customClass="button-interact bg-[rgb(86,98,206)] text-white p-[5px] rounded-[9px] mt-[23px]"
        onClick={handleButton}/>

        <p className="text-[rgba(0,0,0,0.5)] font-semibold">Already have account? 
            <Link to={'/login'} className="text-primary"> Login</Link>
        </p>
        
        </>
    )
}