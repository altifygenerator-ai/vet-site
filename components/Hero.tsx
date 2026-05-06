import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container grid min-h-[680px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <p className="section-kicker mb-4">Veterinary care in Glenwood, AR</p>

          <h1 className="section-title">
            Compassionate care for the animals you love.
          </h1>

          <p className="section-text mt-6 max-w-2xl">
            Wright’s Veterinary Hospital provides trusted local care for pets
            and animals with clear communication, dependable service, and a
            small-town clinic feel.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="tel:8703562424" className="btn-primary">
              Call 870-356-2424
            </a>

            <Link href="/services" className="btn-secondary">
              View Services
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["Local Clinic", "Pet Care", "Animal Health"].map((item) => (
              <div key={item} className="card p-4">
                <p className="text-sm font-black text-[var(--green-dark)]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[var(--gold)]/20 blur-3xl" />

          <div className="card relative overflow-hidden p-3">
            <Image
              src="/images/dogandcat.png"
              alt="Dog and cat"
              width={850}
              height={900}
              priority
              className="h-[520px] w-full rounded-[24px] object-cover"
            />
          </div>

          <div className="card absolute -bottom-8 left-6 max-w-xs p-5">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--green)]">
              Trusted local care
            </p>
            <p className="mt-2 text-lg font-black text-[var(--green-dark)]">
              Serving Glenwood and surrounding communities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}