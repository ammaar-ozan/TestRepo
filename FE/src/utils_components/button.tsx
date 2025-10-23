interface ButtonType {
  content: string,
  onClick?: () => void,
  customClass?: string
}


export const Button_Component = ({content,onClick,customClass,}: ButtonType ) => {

  return (
    <button className={customClass ? customClass : "mt-[40px] bg-primary text-white p-[5px] rounded-[9px] button-interact"} onClick={onClick}>
      {content}
    </button>
  );
};
