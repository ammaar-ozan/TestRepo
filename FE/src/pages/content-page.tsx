import { ContentView } from "../components/home-components/Content-view"
import { SideNavbar } from "../components/SideNavbar"

export const ContentViewPage = () => {
    return (
        <section className="w-screen max-w-[1400px] mx-auto flex overflow-scroll">
            <SideNavbar />
            <ContentView />
        </section>
    )
}