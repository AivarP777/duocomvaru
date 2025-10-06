import About from "@/components/about/About";
import StudyCases from "@/components/blog/StudyCases";

export default function AboutPage() {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: "url('/backgrounds/design21.jpg')", // 👈 siia oma pildi tee
        backgroundPosition: "-800px -50px", // 👈 tõstab taustapilti ülespoole
          backgroundColor: "#000",
      }}
    >
      <div className="bg-black/40 min-h-screen">
        <About />

        {/* Study Cases blokk */}
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
          <StudyCases />
        </div>
      </div>
    </main>
  );
}
