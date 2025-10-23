import { SideNavbar } from "../components/SideNavbar"
import { UserProfile } from "../components/UserProfile"

export function ProfilePage () {
    return (
        <section className="w-screen max-w-[1400px] mx-auto flex items-center">
            <SideNavbar />
            <UserProfile />
        </section>
    )
}