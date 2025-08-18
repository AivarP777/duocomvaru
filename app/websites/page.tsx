import Image from "next/image";

export default function Page() {
  return (
    <section className="relative w-full min-h-[820px] bg-black text-white overflow-hidden">
      {/* RIGHT: image fills the right side */}
      <div className="absolute inset-y-0 right-0 w-[62%]">
        <Image
          src="/backgrounds/websites.png"
          alt="websites background"
          fill
          priority
          className="object-cover rounded-l-2xl"
          sizes="(min-width:1280px) 62vw, 100vw"
        />
        {/* Darkening gradient so text is readable when it overlaps */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/50 to-black/90 rounded-l-2xl" />
      </div>

      {/* OPTIONAL: subtle pink glow like in your mockup */}
      <div className="pointer-events-none absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full bg-pink-800/20 blur-3xl" />

      {/* LEFT: content that overlaps slightly onto the image */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-[620px]">
          <h1 className="bg-gradient-to-r from-[#C22B89] via-[#FEFEFE] to-[#FEFEFE] bg-clip-text text-transparent text-5xl font-medium leading-tight">
            Web sites design & development
          </h1>

          <p className="mt-4 text-[16px] text-[#A6A6A6]">
            We help businesses build and grow effective e-commerce solutions —
            whether it’s an online store, booking system, or custom-built platform.
          </p>

          {/* badges / bullets etc */}
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-gray-300">
            <li>✔ All in one</li>
            <li>✔ Fully secured</li>
            <li>✔ Best user experience</li>
            <li>✔ All responsive</li>
          </ul>

          {/* CTA row */}
          <div className="mt-8 flex items-center gap-3">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="h-10 w-64 rounded-full bg-black/80 px-4 text-sm outline-none ring-1 ring-white/15"
            />
            <button className="h-10 rounded-full px-5 font-medium text-black bg-white hover:bg-gray-200 transition">
              Let’s Talk
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
