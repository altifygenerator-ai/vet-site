export default function EmergencyBar() {
  return (
    <div className="bg-[var(--green-dark)] text-white">
      <div className="container flex flex-col items-center justify-between gap-2 py-3 text-center text-sm font-bold sm:flex-row sm:text-left">
        <p>Need veterinary care? Call Wright’s Veterinary Hospital today.</p>

        <a href="tel:8703562424" className="text-[var(--gold)] hover:text-white">
          870-356-2424
        </a>
      </div>
    </div>
  );
}