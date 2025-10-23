import { ContentSection } from "../components/home-components/content-section"
import { SideNavbar } from "../components/SideNavbar"
import { GuestLoginBox } from "../guest-component/GuestBox"

export const HomePage = () => {
    return (
        <section className="w-screen  max-w-[1400px] flex gap-[50px] mx-auto">
            <SideNavbar />
            <ContentSection />
            <GuestLoginBox />
        </section>
    )
}