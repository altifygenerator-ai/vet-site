import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[rgba(246,250,248,0.9)] backdrop-blur-xl">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/vetlogo.png"
            alt="Wright’s Veterinary Hospital logo"
            width={62}
            height={62}
            className="rounded-full"
          />

          <div>
            <p className="text-lg font-black text-[var(--green-dark)]">
              Wright’s Veterinary
            </p>
            <p className="hidden text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)] sm:block">
              Glenwood, Arkansas
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-black text-[var(--green-dark)] md:flex">
          <Link href="/about" className="hover:text-[var(--green)]">
            About
          </Link>
          <Link href="/services" className="hover:text-[var(--green)]">
            Services
          </Link>
          <Link href="/team" className="hover:text-[var(--green)]">
            Team
          </Link>
          <Link href="/contact" className="hover:text-[var(--green)]">
            Contact
          </Link>
        </nav>

        <a href="tel:8703562424" className="btn-primary">
          Call
        </a>
      </div>
    </header>
  );
}