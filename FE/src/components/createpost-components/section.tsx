import { CategoryInput } from "./category-input"

export const CreatePostSection = () => {
    return (
        <div className="w-[78%] min-w-[800px] mx-auto flex flex-col h-screen p-[15px] overflow-scroll">
            <h1 className="font-semibold text-[2.3em] py-[20px] text-primary">Post your idea</h1>

            <h2 className="font-semibold text-[1.5em] mt-[20px] text-[rgba(0,0,0,0.6)]">Enter Image</h2>
            <input type="file" accept="image/*" placeholder="" className="border text-[1.2em] px-[10px] py-[5px] mt-[20px] rounded-[6px]
            border-[rgba(0,0,0,0.3)] outline-0 font-semibold text-[rgb(23,25,37)]"/>

            <h2 className="font-semibold text-[1.5em] mt-[40px] text-[rgba(0,0,0,0.6)]">Enter your title idea</h2>
            <input type="text" placeholder="" className="border text-[1.2em] px-[10px] py-[5px] mt-[20px] rounded-[6px]
            border-[rgba(0,0,0,0.3)] outline-0 font-semibold text-[rgb(23,25,37)]"/>

            <CategoryInput />

            <h2 className="font-semibold text-[1.5em] mt-[20px] text-[rgba(0,0,0,0.6)]">Enter idea description</h2>
            <textarea placeholder="" className="border text-[1em] px-[10px] py-[5px] mt-[20px] rounded-[6px]
            border-[rgba(0,0,0,0.3)] outline-0 font-semibold text-[rgb(23,25,37)] h-[400px] shrink-0"/>

            <button 
            className="border mt-[30px] bg-primary py-[7px] text-white text-[1.1em] rounded-[8px] 
            hover:bg-white hover:text-primary
            active:bg-primary active:text-white duration-150"
            >Upload idea</button>
        </div>
    )
}