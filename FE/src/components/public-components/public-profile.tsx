import { ContentSection } from "../profile-components/content-section";
import { HeaderPublicProfile } from "./header-pubprofile";

export const PublicProfileSection = () => {
  return (
    <div className="h-screen w-[80%] p-[10px] mx-auto flex flex-col overflow-scroll gap-[100px]">
      <HeaderPublicProfile />
      <div className="w-fit p-[20px]">
        <ContentSection />
      </div>
    </div>
  );
};
