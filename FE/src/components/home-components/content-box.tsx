import { HeaderContent } from "../contentbox-components/header-content";
import { SectionComponent } from "../contentbox-components/section-content";
import { FooterComponent } from "../contentbox-components/footer-content";

interface ContentType {
  user: string,
  subtitle?: string,
  category: string,
  question: string,
  desc: string
}

export const ContentBox = ({user, subtitle, category, question, desc}: ContentType) => {
  return (
    <div className="w-full border border-Greykecik pb-[50px] pt-[20px] flex flex-col px-[40px] rounded-[10px]
    hover:bg-[rgba(0,0,0,0.050)] hover:border-[rgba(0,0,0,0.400)]">
      <HeaderContent user={user} subtitle={subtitle} category={category}/>
      <SectionComponent question={question} desc={desc}/>
      <FooterComponent />
    </div>
  );
};
