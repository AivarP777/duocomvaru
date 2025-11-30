"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation"; // locale-aware router
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface EmailFormProps {
  gradient?: string;
}

export function EmailForm({
  gradient = "from-[#C22B89] via-[#498DAA] to-[#A76BF2]",
}: EmailFormProps) {
  const router = useRouter();
  const t = useTranslations("EmailForm");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // ⭐ ÄRA lisa locale’i käsitsi – router teeb seda ise
    router.push(`/contact?email=${encodeURIComponent(email)}`);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1 }}
      className={`relative flex items-center w-full max-w-[367px] h-[50px]
                  rounded-full p-[1px] mb-5
                  bg-gradient-to-r ${gradient}
                  bg-[length:200%_200%] animate-gradient-flow
                  shadow-[0_0_15px_rgba(167,107,242,0.4)]`}
    >
      <div className="flex items-center flex-1 h-full rounded-full px-2 bg-black/90">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("placeholder")}
          className="flex-1 border-none bg-transparent text-white placeholder:text-zinc-300
                     focus-visible:ring-0 focus-visible:ring-offset-0 rounded-full"
        />

        <Button
  type="submit"
  className="
    inline-flex items-center justify-center
    px-7 h-[38px] ml-2 rounded-full font-medium transition-all duration-300
    bg-white text-[#0B0A10] shadow-sm
    cursor-pointer

    hover:bg-gradient-to-r hover:from-[#C22B89] hover:to-[#A76BF2] hover:text-white
    hover:shadow-[0_0_18px_rgba(167,107,242,0.6)]

    active:scale-[0.97]
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF]/60
  "
>
  {t('button')}
</Button>


      </div>
    </motion.form>
  );
}
