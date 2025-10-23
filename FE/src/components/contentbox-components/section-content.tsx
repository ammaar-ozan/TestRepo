export const SectionComponent = ({question, desc}: {question: string, desc: string}) => {
  return (
    <>
      <img
        src=""
        alt=""
        className="bg-Greykecik w-screen h-[400px] rounded-[10px] mb-[15px]"
      />
      <h1 className="font-semibold text-[1.5em]">{question}</h1>
      <p className="font-semibold">Solution</p>
      <p className="text-[rgba(0,0,0,0.500)] mt-[10px]">{desc}</p>
    </>
  );
};
