import Link from "next/link";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-4 pt-20 text-center">
        <h1 className="text-3xl font-bold md:text-4xl">About GearHive</h1>
        <p className="mt-5 leading-relaxed opacity-80">
          GearHive is a rental marketplace that connects equipment owners with
          customers who need tools, machines and gear for a limited time.
          Owners earn from equipment that would otherwise sit unused, and
          customers save money by renting instead of buying. Every listing is
          reviewed by our admin team, every booking is checked for
          availability, and every payment is processed securely through Stripe.
        </p>
        <Link href="/equipment" className="btn btn-primary mt-8">
          Explore Equipment
        </Link>
      </section>
      <WhyChooseUs />
    </>
  );
}