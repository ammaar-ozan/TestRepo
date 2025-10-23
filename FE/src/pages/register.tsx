import { RegisterBox } from "../components/register-box";

export const RegisterPage = () => {
  return (
    <section className="h-screen background-login flex justify-center items-center">
      <div className="bg-white w-[400px] p-[40px] flex flex-col gap-[14px] rounded-[10px]">
        <RegisterBox />
      </div>
    </section>
  );
};
