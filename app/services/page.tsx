import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Wellness Care",
    text: "Routine exams and preventive care focused on long-term animal health and wellness.",
  },
  {
    title: "Diagnostics",
    text: "Testing and evaluation to help identify illnesses, injuries, and health concerns.",
  },
  {
    title: "Surgery",
    text: "Professional surgical care with attention to safety, comfort, and recovery.",
  },
  {
    title: "Dental Care",
    text: "Dental services to help improve comfort, hygiene, and overall health.",
  },
  {
    title: "In-House Labs",
    text: "Helpful testing and results handled directly through the clinic when available.",
  },
  {
    title: "Reproduction Services",
    text: "Support and veterinary care related to breeding and reproductive health.",
  },
  {
    title: "Same-Day EIA Testing",
    text: "Fast EIA testing services for qualifying animals and situations.",
  },
  {
    title: "General Animal Care",
    text: "Dependable veterinary care for pets and animals in the Glenwood area.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="section-kicker mb-3">Services</p>

              <h1 className="section-title">
                Veterinary services for local families and animals.
              </h1>

              <p className="section-text mt-6">
                Wright’s Veterinary Hospital offers a range of services focused
                on helping animals stay healthy while keeping care simple and
                accessible for owners.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <div key={service.title} className="card p-7">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--mint)] text-xl font-black text-[var(--green)]">
                    0{index + 1}
                  </div>

                  <h2 className="text-2xl font-black text-[var(--green-dark)]">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                    {service.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
