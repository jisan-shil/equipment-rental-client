import Link from "next/link";
import { FaTools, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
];

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">
              <FaTools />
            </span>
            GearHive
          </Link>
          <p className="mt-4 text-sm leading-relaxed opacity-70">
            A secure rental marketplace that connects equipment owners with
            customers who need the right tools for the job.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/equipment" className="hover:text-primary">All Equipment</Link></li>
            <li><Link href="/how-it-works" className="hover:text-primary">How It Works</Link></li>
            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Categories</h3>
          <ul className="space-y-2 text-sm opacity-80">
            {categories.map((c) => (
              <li key={c}>
                <Link href={`/equipment?category=${encodeURIComponent(c)}`} className="hover:text-primary">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Contact</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Chattogram, Bangladesh</li>
            <li>support@gearhive.com</li>
            <li>+880 1700 000000</li>
          </ul>
          <div className="mt-5 flex gap-3">
            {[FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social link"
                className="btn btn-circle btn-sm btn-outline"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-base-300 py-5 text-center text-sm opacity-70">
        © {new Date().getFullYear()} GearHive. All rights reserved.
      </div>
    </footer>
  );
}