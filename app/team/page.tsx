import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function Team() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-6">Meet the Team</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 border rounded-2xl">
          <h2 className="font-semibold">Dr. Wright</h2>
          <p className="text-gray-600">Experienced and compassionate veterinarian.</p>
        </div>
      </div>
    </main>
  );
}
