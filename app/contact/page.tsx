import Contact from "@/components/contact/Contact";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* BG image separate layer */}
      <div className="absolute inset-0 bg-[url('/backgrounds/contactbg.png')] bg-cover bg-center bg-no-repeat opacity-1000" />

      {/* TOP fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-36 md:h-48 bg-gradient-to-b from-black to-transparent z-0" />

      {/* BOTTOM fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-36 md:h-48 bg-gradient-to-t from-black to-transparent z-0" />

      {/* MID overlay – teeb keskmise ala tumedamaks */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-black/55 to-black/40 z-0" />

      {/* sisu jääb kõige peale */}
      <div className="relative z-10">
        <Contact />
      </div>
    </main>
  );
}

