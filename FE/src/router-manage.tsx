import { BrowserRouter, Route, Routes } from "react-router-dom"
import { LoginPage } from "./pages/login"
import { RegisterPage } from "./pages/register"
import { HomePage } from "./pages/home"
import { ProfilePage } from "./pages/user-profile"
import { ContentViewPage } from "./pages/content-page"
import { PublicProfile } from "./pages/public-pages/public-profile"
import { CreatePost } from "./pages/createpost-page"

export const RouterManagement = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route index path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />}/>
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfilePage />}/>
                <Route path="/ViewIdea" element={<ContentViewPage />}/>
                <Route path="/PublicProfile" element={<PublicProfile />}/>
                <Route path="/create" element={<CreatePost />}/>
            </Routes>
        </BrowserRouter>
    )
}