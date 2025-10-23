export const AccountButton = () => {
  return (
    <div className="flex gap-[20px] pt-[10px]">
      <button
        className="bg-primary text-white w-[25%] py-[3px] rounded-[8px] tracking-[0.8px]
      hover:bg-white hover:text-primary hover:border-primary hover:shadow-[0_4px_10px_2px_rgba(0,0,0,0.300)]
      duration-200 active:bg-primary active:text-white"
      >
        Edit profile
      </button>
    </div>
  );
};

export const AccountPublicButton = () => {
  return (
    <div className="flex gap-[20px] pt-[10px]">
      <button
        className="bg-primary text-white w-[25%] py-[3px] rounded-[8px] tracking-[0.8px]
        hover:bg-white hover:text-primary hover:border-primary hover:shadow-[0_4px_10px_2px_rgba(0,0,0,0.300)]
        duration-200 active:bg-primary active:text-white"
      >
        Edit profile
      </button>
      <button
        className="bg-red-500 text-white w-[25%] py-[3px] rounded-[8px] tracking-[0.8px]
        hover:bg-white hover:text-red-500 hover:border-red-500 hover:shadow-[0_4px_10px_2px_rgba(0,0,0,0.300)]
        duration-200 active:bg-red-500 active:text-white"
      >
        Report
      </button>
    </div>
  );
};
