import { useNavigate } from "react-router-dom";
import { EmailIcon, PasswordIcon } from "../icons/Regisrer_Login_IconPack";
import { Button_Component } from "../utils_components/button";
import { LoginOption } from "../utils_components/LoginOption";
import { InputUser } from "./input";
import { useLoginHook } from "../hooks/login-hook";

export const LoginBox = () => {
  let route = useNavigate()
  const {setEmail, setPassword, isValidated, buttonContent, setBtnContent} = useLoginHook()

  const handleButton = () => {
    if (isValidated) {
      route('/')
    } else {
      setBtnContent('Email and Password incorrect')
    }
  }

  return (
    <>
      <h1 className=" text-[1.8em] font-semibold">Log in</h1>
      <p className="text-[rgba(0,0,0,0.5)]">Please enter your details</p>
      <InputUser placeholder="Email" icons={<EmailIcon />} onChange={(e) => setEmail(e.target.value)}/>
      <InputUser placeholder="Password" icons={<PasswordIcon />} onChange={(e) => setPassword(e.target.value)}/>
      <LoginOption />
      <Button_Component content={buttonContent} onClick={handleButton}/>
    </>
  );
};
