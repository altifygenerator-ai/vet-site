import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section">
          <div className="container grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="section-kicker mb-3">About us</p>

              <h1 className="section-title">
                Local veterinary care built on trust.
              </h1>

              <p className="section-text mt-6">
                Wright’s Veterinary Hospital serves Glenwood and surrounding
                communities with compassionate care for pets and animals. The
                clinic focuses on helping owners feel informed, comfortable, and
                supported throughout treatment and care.
              </p>

              <p className="section-text mt-5">
                Whether it is routine wellness visits, diagnostics, surgery, or
                general animal health concerns, the goal is to provide practical
                and dependable veterinary care close to home.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="card p-5">
                  <p className="font-black text-[var(--green-dark)]">
                    Compassionate care
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    Friendly, patient-focused service for animals and owners.
                  </p>
                </div>

                <div className="card p-5">
                  <p className="font-black text-[var(--green-dark)]">
                    Local convenience
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    Trusted veterinary care in Glenwood, Arkansas.
                  </p>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden p-3">
              <Image
                src="/images/drwright.jpg"
                alt="Veterinarian"
                width={900}
                height={900}
                className="h-[560px] w-full rounded-[24px] object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}