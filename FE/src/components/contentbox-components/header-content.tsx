export const HeaderContent = ({user, category, subtitle}: {user: string, category: string, subtitle?: string}) => {
  return (
    <div className="flex items-center gap-[15px] relative mb-[30px]">
      <div className="w-[40px] h-[40px] bg-Greykecik rounded-[50%]"></div>
      <h1 className="flex flex-col font-semibold text-[1.2em]">
        {user}
        <p className="m-0 text-[rgba(0,0,0,0.500)] text-[0.8em]">{subtitle}</p>
      </h1>
      <p className="absolute right-0 p-[6px] bg-primary text-white font-semibold rounded-[50px] text-[0.9em] px-[20px]">
        {category}
      </p>
    </div>
  );
};
