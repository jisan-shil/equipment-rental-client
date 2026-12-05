import Link from "next/link";

export default function OwnerCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="rounded-box bg-neutral px-6 py-14 text-center text-neutral-content md:px-16">
        <h2 className="text-3xl font-bold md:text-4xl">Own equipment that sits idle?</h2>
        <p className="mx-auto mt-4 max-w-xl opacity-80">
          List it on GearHive and earn money every time someone rents it.
          Manage listings, bookings and earnings from one dashboard.
        </p>
        <Link href="/register" className="btn btn-primary btn-lg mt-8">
          Become an Owner
        </Link>
      </div>
    </section>
  );
}