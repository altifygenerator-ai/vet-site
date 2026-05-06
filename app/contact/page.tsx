import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section">
          <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="card p-8">
              <p className="section-kicker mb-3">Contact</p>

              <h1 className="section-title text-4xl">
                Call or visit the clinic.
              </h1>

              <div className="mt-8 space-y-7">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--muted)]">
                    Phone
                  </p>

                  <a
                    href="tel:8703562424"
                    className="mt-2 block text-2xl font-black text-[var(--green-dark)]"
                  >
                    870-356-2424
                  </a>
                </div>

                <div>
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--muted)]">
                    Address
                  </p>

                  <p className="mt-2 text-xl font-black text-[var(--green-dark)]">
                    Glenwood, Arkansas
                  </p>
                </div>

                <div>
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--muted)]">
                    Hours
                  </p>

                  <div className="mt-2 space-y-2">
                    <p className="font-bold text-[var(--foreground)]">
                      Monday – Friday
                    </p>

                    <p className="font-bold text-[var(--foreground)]">
                      Contact clinic for hours
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href="tel:8703562424" className="btn-primary">
                    Call Now
                  </a>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    className="btn-secondary"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden p-3">
              <iframe
                title="Wright's Veterinary Hospital Map"
                src="https://www.google.com/maps?q=Glenwood%20Arkansas&output=embed"
                className="h-[560px] w-full rounded-[24px] border-0"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}