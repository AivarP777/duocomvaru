'use client';

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function EmailForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // suuname kasutaja kontaktilehele koos e-postiga
    router.push(`/contact?email=${encodeURIComponent(email)}`);
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="
    relative flex items-center w-full max-w-[367px] h-[50px] rounded-full p-[1px] mb-5
    bg-gradient-to-r from-[#C22B89] via-[#498DAA] to-[#A76BF2]
    shadow-[0_0_15px_rgba(167,107,242,0.4)] animate-fade-up
    transition-all duration-300
    sm:h-[50px] sm:max-w-[367px]
    max-sm:max-w-[320px] max-sm:h-[48px]           // 📱 natuke kõrgem, sama visuaalne paksus
  "
>
  <div
    className="
      flex items-center flex-1 h-full rounded-full px-2 bg-black/90
      sm:px-2 sm:h-[48px]
      max-sm:px-2 max-sm:h-[46px]
      transition-all duration-300
    "
  >
    <Input
      type="email"
      placeholder="Enter Your Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
      className="
        flex-1 border-none bg-transparent text-white placeholder:text-zinc-300
        focus-visible:ring-0 focus-visible:ring-offset-0
        text-[14px]
      "
    />
    <Button
      type="submit"
      variant="secondary"
      className="
        rounded-full bg-white text-black font-medium px-8 h-[40px] ml-2
        transition-all duration-300 cursor-pointer
        hover:shadow-[0_0_12px_rgba(255,255,255,0.6)] hover:scale-[1.03]
        max-sm:px-6 max-sm:h-[35px] max-sm:text-[14px] max-sm:ml-2
      "
    >
      <h3>Lets Talk</h3>
    </Button>
  </div>
</form>


  );
}
