export const CategoryInput = () => {
  return (
    <>
      <h2 className="font-semibold text-[1.5em] mt-[40px] text-[rgba(0,0,0,0.6)]">
        Enter your category
      </h2>
      <select name="" id="" className="border py-[10px] mt-[10px] outline-0 rounded-[7px] border-[rgba(0,0,0,0.3)] text-[1.1em]
      px-[20px] font-semibold mb-[20px]">
        <option value="All">All</option>
        <option value="Techonology">Techonolgy</option>
        <option value="Science">Science</option>
        <option value="Hardware">Hardware</option>
        <option value="Life tips">Life tips</option>
        <option value="Bug fixes">Bug fixes</option>
      </select>
    </>
  );
};
