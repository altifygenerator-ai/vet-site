import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--green-dark)] py-10 text-white">
      <div className="container flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-xl font-black">Wright’s Veterinary Hospital</p>
          <p className="mt-1 text-sm text-white/65">
            Glenwood, Arkansas
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm font-bold text-white/75">
          <a href="tel:8703562424" className="hover:text-white">
            870-356-2424
          </a>
          <Link href="/services" className="hover:text-white">
            Services
          </Link>
          <Link href="/about" className="hover:text-white">
            About
          </Link>
          <Link href="/contact" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}