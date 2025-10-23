import { ContentSection } from "./profile-components/content-section"
import { ProfileHeader } from "./profile-components/header-section"

export const UserProfile = () => {
    return (
        <div className="h-screen w-[80%] p-[10px] mx-auto flex flex-col overflow-scroll gap-[100px]">
            <ProfileHeader />
            <div className="w-fit p-[20px]">
                <ContentSection />
            </div>
        </div>
    )
}