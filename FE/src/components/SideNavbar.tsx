import { useState } from "react";
import { AddIcon, HomeIcon, LogoutIcon, ProfileIcon } from "../icons/home_iconpack";
import { useNavigate } from "react-router-dom";

export const SideNavbar = () => {

  const [hoverProfile, setHoverProfile] = useState(false)
  const [hoverCreate, setHoverCreate] = useState(false)
  const [hoverLogout, setHoverLogout] = useState(false)
  const [hoverHome, setHoverHome] = useState(false)
  const navigate = useNavigate()

  return (
    <nav className="border-r w-[185px] h-screen flex flex-col border-Greykecik gap-[5px] shrink-0">

      <h1 className="text-center py-[20px] text-[1.4em] font-semibold text-primary">
        Amarist
      </h1>

      <p
      className="flex gap-[12px] font-semibold text-[1em] 
      items-center pl-[20px] py-[10px] hover:text-primary"
      onMouseEnter={() => setHoverHome(true)}
      onMouseLeave={() => setHoverHome(false)}
      onClick={() => navigate('/')}
      >
        <HomeIcon hover={hoverHome}/>
        Home
      </p>
      <p 
      className="flex gap-[12px] font-semibold text-[1em] 
      items-center pl-[20px] py-[10px] hover:text-primary"
      onMouseEnter={() => setHoverCreate(true)}
      onMouseLeave={() => setHoverCreate(false)}
      onClick={() => navigate('/create')}
      >
        <AddIcon hover={hoverCreate}/>
        Create Post
      </p>

      <p className="flex gap-[12px] font-semibold text-[1em] 
      items-center pl-[20px] py-[10px] hover:text-primary"
      onMouseEnter={() => setHoverProfile(true)}
      onMouseLeave={() => setHoverProfile(false)}
      onClick={() => navigate('/profile')}>
        <ProfileIcon hover={hoverProfile}/>
        Profile
      </p>

      <p className="flex gap-[12px] font-semibold text-[1em] 
      items-center pl-[20px] py-[10px] hover:text-primary"
      onMouseEnter={() => setHoverLogout(true)}
      onMouseLeave={() => setHoverLogout(false)}
      >
        <LogoutIcon hover={hoverLogout}/>
        Logout
      </p>

    </nav>
  );
};
