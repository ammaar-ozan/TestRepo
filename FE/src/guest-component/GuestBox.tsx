import { useNavigate } from "react-router-dom"
import { Button_Component } from "../utils_components/button"

export const GuestLoginBox = () => {

    let navigate = useNavigate()

    return (
        <div className="border border-Greykecik w-[27%] min-w-[300px] h-fit mt-[12px] rounded-[12px]
        flex flex-col text-[1em] gap-[20px] font-semibold pb-[40px]">
            <h1 className="text-center pt-[20px] text-[1.2em]">New to AmaristFlow</h1>
            <p className="text-center text-[rgba(0,0,0,0.500)]">Join now for the experience</p>

            <Button_Component content="Login" 
            onClick={() => navigate('/login')} 
            customClass="active:bg-primary active:text-white duration-200 w-[55%] mx-auto border 
            border-[rgba(0,0,0,0.300)] rounded-[10px] py-[2px]"/>

            <p className="text-center text-[rgba(0,0,0,0.500)]">Or you didnt have account</p>

            <Button_Component content="Sign up"
            onClick={() => navigate('/register')} 
            customClass="active:bg-primary active:text-white duration-200 w-[55%] mx-auto border 
            border-[rgba(0,0,0,0.300)] rounded-[10px] py-[2px]"/>
        </div>
    )
}