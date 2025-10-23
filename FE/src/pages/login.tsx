import { LoginBox } from '../components/login-box'
import '../tailwind.css'

export const LoginPage = () => {
    return (
        <section className="h-screen background-login flex justify-center items-center">
            <div className='bg-white w-[400px] p-[40px] flex flex-col gap-[16px] rounded-[10px]'>
                <LoginBox />
            </div>
        </section>
    )
}