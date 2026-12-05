import HowItWorks from "@/components/home/HowItWorks";
import Faq from "@/components/home/Faq";

export const metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorks />
      <Faq />
    </>
  );
}