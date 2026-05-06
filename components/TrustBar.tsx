const items = [
  "Compassionate local care",
  "Clear communication",
  "Friendly clinic experience",
];

export default function TrustBar() {
  return (
    <section className="pb-8">
      <div className="container">
        <div className="card grid gap-4 p-5 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-[rgba(20,90,67,0.06)] p-5 text-center"
            >
              <p className="font-black text-[var(--green-dark)]">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}