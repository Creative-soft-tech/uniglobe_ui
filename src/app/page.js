import Image from "next/image";
import Button from "./components/Button";
import Banner from "./components/Banner";
import StatsDisplay from "./components/StatsDisplay";
import AboutSection from "./components/AboutSection";
import StudyDestinationSection from "./components/StudyDestinationSection";
import StudentExperienceSection from "./components/StudentExperienceSection";
import StudentSuccessSection from "./components/StudentSuccessSection";
import GlobalPartnerSection from "./components/GlobalPartnerSection";
import MaximizingSection from "./components/MaximizingSection";
import ValuedInstitutesSection from "./components/ValuedInstitutesSection";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <StatsDisplay></StatsDisplay>
      <AboutSection></AboutSection>
      <StudyDestinationSection></StudyDestinationSection>
      <StudentExperienceSection></StudentExperienceSection>
      <StudentSuccessSection></StudentSuccessSection>
      <MaximizingSection></MaximizingSection>
      <GlobalPartnerSection></GlobalPartnerSection>
      <ValuedInstitutesSection></ValuedInstitutesSection>
    </div>
  );
}
