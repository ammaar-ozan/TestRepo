export const GuestProfile = () => {
  return (
    <div className="w-[40%] border border-Greykecik h-[200px] mx-auto rounded-[10px] flex flex-col justify-center items-center gap-[20px] shadow-[0_5px_19px_2px_rgba(0,0,0,0.200)]">
      <h1 className="text-center text-[1.8em] font-semibold">
        Anda belum memiliki akun
      </h1>
      <button className="py-[4px] w-[40%] border border-[rgba(0,0,0,0.300)] rounded-[6px] active:bg-primary active:text-white duration-200">
        Register
      </button>
    </div>
  );
};
