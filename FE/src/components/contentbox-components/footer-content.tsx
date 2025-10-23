import { useState } from "react";
import { CommentIcon, LoveIcon } from "../../icons/home_iconpack";

export const FooterComponent = () => {
  const [isLiked, setIsLiked] = useState(false);
  return (
    <div className="flex gap-[20px] justify-end">

      <button
        className="mt-[40px] bg-primary text-white p-[5px] px-[20px] rounded-[9px] flex items-center gap-[10px]"
        onClick={() => setIsLiked(!isLiked)}>
        {" "}
        <LoveIcon isLiked={isLiked} /> 100
      </button>

      <button className="mt-[40px] bg-primary text-white p-[5px] px-[20px] rounded-[9px] flex items-center gap-[10px]">
        {" "}
        <CommentIcon /> 100
      </button>
    </div>
  );
};
