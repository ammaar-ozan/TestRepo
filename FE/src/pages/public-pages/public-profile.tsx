import { PublicProfileSection } from "../../components/public-components/public-profile";
import { SideNavbar } from "../../components/SideNavbar";

export const PublicProfile = () => {
  return (
    <section className="w-screen max-w-[1400px] mx-auto flex items-center">
      <SideNavbar />
      <PublicProfileSection />
    </section>
  );
};
