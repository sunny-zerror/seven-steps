import About from "@/components/home/About";
import Hero from "@/components/home/Hero";
import PracticeSlider from "@/components/home/PracticeSlider";
import Teams from "@/components/home/Teams";
import WorkSlider from "@/components/home/WorkSlider";
import Story from "@/components/home/Story";
import Press from "@/components/home/Press";
import { createPageMetadata } from "@/lib/seo";

const HomePage = () => {
  return (
    <>
    <Hero />
    <About/>
    <PracticeSlider/>
    <Teams/>
    <WorkSlider/>
    <Story/>
    <Press/>
    </>
  );
};

export default HomePage;

export async function generateMetadata() {
  return createPageMetadata("/");
}
