"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Inter } from "next/font/google";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";

const inter = Inter({ subsets: ["latin"] });

export default function Contact() {
  const t = useTranslations("Contact");
  const locale = useLocale();

  // loe ?email= footerist
  const searchParams = useSearchParams();
  const prefillEmail = searchParams.get("email") ?? "";

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | "ok" | "error">(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formEl = e.currentTarget;

    setLoading(true);
    setStatus(null);

    try {
      const formData = new FormData(formEl);

      const name = (formData.get("name") ?? "").toString().trim();
      const email = (formData.get("email") ?? "").toString().trim();
      const subject = (formData.get("subject") ?? "").toString().trim();
      const message = (formData.get("message") ?? "").toString().trim();

      const selectedServices: string[] = [];
      if (formData.get("web")) selectedServices.push("Web Design");
      if (formData.get("startup")) selectedServices.push("Start Up");
      if (formData.get("ecom")) selectedServices.push("eCommerce");
      if (formData.get("apps")) selectedServices.push("Applications");

      if (!name || !email || !message) {
        throw new Error("Required fields missing");
      }

      const fullMessage =
        [
          subject && `Subject: ${subject}`,
          selectedServices.length > 0 &&
            `Services: ${selectedServices.join(", ")}`,
          "",
          "Message:",
          message,
        ]
          .filter(Boolean)
          .join("\n");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: fullMessage,
        }),
      });

      if (!res.ok) throw new Error("Failed to send");

      formEl.reset();
      setStatus("ok");
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="py-10 md:py-16">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="rounded-2xl md:rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.35)] p-5 md:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* RIGHT: pealkiri + vorm (📱 order-1, 💻 order-2) */}
            <div className="flex flex-col order-1 lg:order-2">
              {/* Pealkirjad */}
              <div className="mb-5">
                <h1 className="text-white text-[22px] md:text-[24px] font-medium leading-tight">
                  {t("heading1")}
                </h1>
                <h2 className="text-white text-[22px] md:text-[24px] font-semibold leading-tight">
                  {t("heading2")}
                </h2>
                <p
                  className={`${inter.className} mt-2 text-xs font-medium bg-gradient-to-r from-[#7A7A8A] via-[#BDBDBD] to-[#837C8E] bg-clip-text text-transparent`}
                >
                  {t("poweredBy")}
                </p>
              </div>

              {/* VORM */}
              <form
                className="grid grid-cols-1 md:grid-cols-2 gap-3"
                onSubmit={handleSubmit}
              >
                {/* Name + Email */}
                <Field
                  id="name"
                  label={t("fieldNameLabel")}
                  placeholder={t("fieldNamePlaceholder")}
                />
                <Field
                  id="email"
                  type="email"
                  label={t("fieldEmailLabel")}
                  placeholder={t("fieldEmailPlaceholder")}
                  defaultValue={prefillEmail}
                />

                {/* Subject (täislaius) */}
                <div className="md:col-span-2">
                  <Field
                    id="subject"
                    label={t("fieldSubjectLabel")}
                    placeholder={t("fieldSubjectPlaceholder")}
                  />
                </div>

                {/* Message (täislaius) */}
                <div className="md:col-span-2">
                  <TextAreaField
                    id="message"
                    label={t("fieldMessageLabel")}
                    rows={5}
                    placeholder={t("fieldMessagePlaceholder")}
                  />
                </div>

                {/* Divider */}
                <div className="md:col-span-2 h-px bg-white/10 my-1" />

                {/* Checkbox grid 2x2 */}
                <div className="md:col-span-2 grid grid-cols-2 gap-y-3">
                  <Checkbox id="web" label={t("serviceWeb")} />
                  <Checkbox id="startup" label={t("serviceStartup")} />
                  <Checkbox id="ecom" label={t("serviceEcom")} />
                  <Checkbox id="apps" label={t("serviceApps")} />
                </div>

                {/* Terms + Submit */}
                <div className="md:col-span-2 flex flex-col gap-4 mt-10">
                  <label className="inline-flex items-start gap-2 text-[12px] text-white/70">
                    <input
                      type="checkbox"
                      required
                      className="h-[14px] w-[14px] appearance-none border border-white/30 rounded-[3px] checked:bg-white checked:border-white"
                    />
                    <span>
                      {t("termsPrefix")}{" "}
                      <Link
                        href={`/${locale}/privacy`}
                        className="text-purple-500 underline underline-offset-2"
                      >
                        {t("termsLinkText")}
                      </Link>
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="h-12 rounded-full bg-[#E2DEDE] text-[#2C2C2C] font-medium shadow hover:bg-[#E2DEDE]/90 transition disabled:opacity-60"
                  >
                    {loading ? t("buttonSending") : t("buttonSend")}
                  </button>

                  {status === "ok" && (
                    <p className="text-xs text-green-400">{t("statusOk")}</p>
                  )}
                  {status === "error" && (
                    <p className="text-xs text-red-400">{t("statusError")}</p>
                  )}
                </div>
              </form>
            </div>

            {/* LEFT: 3 kaarti (📱 order-2, 💻 order-1) */}
            <div className="flex flex-col gap-5 order-2 lg:order-1">
              <CTABox>
                <h4 className="text-white font-medium">
                  {t("ctaZoomTitle")}
                </h4>
                <p className="text-white/80 text-sm">
                  {t("ctaZoomDescription")}
                </p>
                <Link
                  href="https://calendly.com/duocom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 text-white"
                >
                  Calendly.com/Duocom
                </Link>
              </CTABox>

              <CTABox gradient="pink">
                <h4 className="text-white font-medium">
                  {t("ctaEmailTitle")}
                </h4>
                <p className="text-white/80 text-sm">
                  {t("ctaEmailDescription")}
                </p>
                <a
                  href="mailto:hello@duocom.ee"
                  className="underline underline-offset-2 text-white"
                >
                  hello@duocom.ee
                </a>
              </CTABox>

              <CTABox gradient="teal">
                <h4 className="text-white font-medium">
                  {t("ctaWhatsAppTitle")}
                </h4>
                <p className="text-white/80 text-sm">
                  {t("ctaWhatsAppDescription")}
                </p>
                <span className="text-white underline underline-offset-2">
                  +372 5308 7885
                </span>
              </CTABox>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------- UI helpers ----------------- */

function CTABox({
  children,
  gradient,
}: {
  children: React.ReactNode;
  gradient?: "pink" | "teal";
}) {
  const base =
    "min-h-[110px] rounded-2xl border border-white/10 px-5 py-4 shadow-inner backdrop-blur-xl";
  const bg =
    gradient === "pink"
      ? "bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,167,244,0.15)_100%)]"
      : gradient === "teal"
      ? "bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(94,220,222,0.15)_100%)]"
      : "bg-white/[0.06]";
  return <div className={`${base} ${bg}`}>{children}</div>;
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  defaultValue,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[13px] text-white/75">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="h-10 rounded-md border border-white/20 bg-black/30 text-white placeholder-white/50 px-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF]"
      />
    </div>
  );
}

function TextAreaField({
  id,
  label,
  rows = 5,
  placeholder,
}: {
  id: string;
  label: string;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[13px] text-white/75">
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        rows={rows}
        placeholder={placeholder}
        className="rounded-md border border-white/20 bg-black/30 text-white placeholder-white/50 px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF]"
      />
    </div>
  );
}

function Checkbox({ id, label }: { id: string; label: string }) {
  return (
    <label
      htmlFor={id}
      className="inline-flex items-center gap-2 text-white/70 text-[12px]"
    >
      <input
        id={id}
        name={id}
        type="checkbox"
        className="h-[14px] w-[14px] appearance-none border border-white/30 rounded-[3px] checked:bg-white checked:border-white"
      />
      <span>{label}</span>
    </label>
  );
}
