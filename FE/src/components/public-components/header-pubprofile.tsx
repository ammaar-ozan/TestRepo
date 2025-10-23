import { AccountPublicButton } from "../profile-components/account-button";

export const HeaderPublicProfile = () => {
  return (
    <div className="w-full flex justify-center items-center gap-[30px] p-[20px]">
      <img
        src="./ghost.jpg"
        alt=""
        className="w-[170px] h-[170px] rounded-[50%] shadow-[0_4px_10px_4px_rgba(0,0,0,0.300)] shrink-0"
      />
      <div className="flex flex-col gap-[10px] w-fit">
        <h1 className="text-[1.9em] font-semibold">Amarist Catalsyt</h1>
        <p className="w-[500px] text-[rgba(0,0,0,0.5)]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab similique
          quaerat officiis odio iste quia harum suscipit ex voluptates quis?
        </p>
        <AccountPublicButton />
      </div>
    </div>
  );
};
