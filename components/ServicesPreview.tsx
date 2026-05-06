import Link from "next/link";

const services = [
  {
    title: "Wellness Care",
    text: "Routine checkups, exams, and preventive care to help keep your pets healthy.",
  },
  {
    title: "Diagnostics",
    text: "Helpful testing and evaluation when something feels off or needs a closer look.",
  },
  {
    title: "Surgery",
    text: "Professional surgical care with a focus on safety, comfort, and communication.",
  },
  {
    title: "Dental Care",
    text: "Dental support to help protect your pet’s mouth, comfort, and overall health.",
  },
];

export default function ServicesPreview() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker mb-3">Services</p>
          <h2 className="section-title">Veterinary care made easier.</h2>
          <p className="section-text mt-5">
            From routine visits to more involved care, Wright’s Veterinary
            Hospital helps local pet owners get answers and support.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div key={service.title} className="card p-7">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--mint)] text-xl font-black text-[var(--green)]">
                0{index + 1}
              </div>

              <h3 className="text-2xl font-black text-[var(--green-dark)]">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                {service.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services" className="btn-primary">
            See All Services
          </Link>
        </div>
      </div>
    </section>
  );
}