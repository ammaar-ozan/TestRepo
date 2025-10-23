export const LoginOption = () => {
  return (
    <div className="flex justify-between">
      <div className="flex gap-[10px]">
        <input
          type="checkbox"
          name=""
          id=""
          className="text-[rgb(114,124,207)] accent-[rgb(114,124,207)]"
        />
        <p>Remember me</p>
      </div>
      <p className="text-[rgba(0,0,0,0.5)]">Reset password</p>
    </div>
  );
};
