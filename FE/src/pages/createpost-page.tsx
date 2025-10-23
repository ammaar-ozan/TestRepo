import { CreatePostSection } from "../components/createpost-components/section"
import { SideNavbar } from "../components/SideNavbar"

export const CreatePost = () => {
    return (
        <section className="w-screen max-w-[1400px] mx-auto flex">
            <SideNavbar />
            <CreatePostSection />
        </section>
    )
}