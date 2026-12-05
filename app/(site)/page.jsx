import Banner from "@/components/home/Banner";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import Categories from "@/components/home/Categories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import Reviews from "@/components/home/Reviews";
import Faq from "@/components/home/Faq";
import OwnerCta from "@/components/home/OwnerCta";

export default function Home() {
  return (
    <>
      <Banner />
      <FeaturedEquipment />
      <Categories />
      <WhyChooseUs />
      <HowItWorks />
      <Reviews />
      <Faq />
      <OwnerCta />
    </>
  );
}