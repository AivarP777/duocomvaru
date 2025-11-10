"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FeatureShowcase from "@/components/sections/FeatureShowcase";
import FaqSection from "@/components/sections/FaqSection";
import { EmailForm } from "@/components/hero/EmailForm";
import { CreditCard, Truck, Blocks } from "lucide-react";
import * as React from "react";

const FadeIn: React.FC<React.PropsWithChildren<{ delay?: number }>> = ({
  children,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ amount: 0.3, once: false }}
    transition={{ duration: 0.6, ease: "easeOut", delay }}
  >
    {children}
  </motion.div>
);

export default function EcommerceClient() {
  return (
    <div className="relative overflow-x-hidden bg-black text-white">
      {/* ============ HERO ============ */}
      <section className="relative z-10 flex items-center overflow-x-hidden py-16 md:min-h-[820px]">
        {/* glow */}
        <div className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-[#0446B0]/25 blur-3xl" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-10 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          {/* LEFT – copy */}
          <div className="w-full max-w-[560px] text-left">
            <h1 className="bg-gradient-to-r from-[#498DAA] via-[#FEFEFE] to-[#FEFEFE] bg-clip-text text-transparent text-4xl font-medium leading-tight sm:text-5xl">
              eCommerce design &amp; development
            </h1>

            <p className="mt-4 text-[15px] text-[#A6A6A6] sm:text-[16px]">
              Sell your products or services with a fast, secure e-commerce
              platform. We make your store visually delightful, technically
              lightning-fast, and seamlessly integrated with your business
              logic.
            </p>

            {/* 2×2 ka mobiilis, veidi kompaktsem */}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 text-[13px] text-gray-300 sm:grid-cols-2 sm:text-sm">
              {[
                "Fast & SEO-friendly",
                "Secure payments",
                "Parcel lockers & couriers",
                "Integrations (CMS/ERP)",
              ].map((label) => (
                <li key={label} className="flex items-center gap-2">
                  {/* gradient check icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <defs>
                      <linearGradient
                        id="heroCheckGradient"
                        x1="0"
                        y1="0"
                        x2="24"
                        y2="24"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#498DAA" />
                        <stop offset="1" stopColor="#00FFFF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M20 6L9 17L4 12"
                      stroke="url(#heroCheckGradient)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {label}
                </li>
              ))}
            </ul>

            {/* Email form – mobiilis stacked, arvutis reas */}
            <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4 md:w-auto">
              <EmailForm gradient="from-[#498DAA] to-[#B6D3E1]" />
            </div>
          </div>

          {/* RIGHT – hero visual */}
          <div className="relative mt-8 flex w-full justify-center md:mt-0 md:w-[46%] md:max-w-[600px] md:justify-end">
            <div className="relative w-full max-w-[420px] sm:max-w-[520px] md:max-w-[600px]">
              <Image
                src="/backgrounds/ecommerce.png"
                alt="eCommerce showcase"
                width={1200}
                height={800}
                className="rounded-2xl object-contain shadow-2xl"
                priority
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-l from-transparent via-black/30 to-black/70" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK / STACK */}
      <section className="bg-black">
        <div className="mx-auto flex max-w-[1282px] flex-col items-start gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:py-24">
          {/* TEXT – mobiilis esimene, desktopil paremal */}
          <div className="order-1 w-full lg:order-2 lg:w-[690px]">
            <FadeIn>
              <h2 className="mb-8 text-center text-[28px] font-semibold text-white sm:text-[32px] lg:text-left lg:text-[40px]">
                How we build your store
              </h2>
            </FadeIn>

            <div className="space-y-8 text-[15px] text-gray-300 sm:text-[16px]">
              {[
                {
                  h: "Stack & Tools",
                  p: "We prototype in Figma and build with Next.js / Node.js / TypeScript / Tailwind. Use a headless CMS (Sanity / Payload / Medusa) or a lightweight admin tailored to your needs. The result: a fast, secure, and scalable store—without plugin bloat.",
                },
                {
                  h: "Payments & Shipping",
                  p: "We integrate Montonio, Stripe, MakeCommerce, and more. Shipping via Itella / Omniva / DPD (parcel lockers, courier, in-store pickup). Email/SMS confirmations and rule-based shipping rates.",
                },
                {
                  h: "SEO, Performance & Reporting",
                  p: "SSR/ISR, clean markup, schema.org, and Core Web Vitals. Analytics (GA4 / Matomo) with a dashboard to track sales, conversion, and checkout drop-offs.",
                },
                {
                  h: "Integrations",
                  p: "Sync product catalog, inventory, and orders (WMS/ERP/CRM). Webhooks, APIs, and background jobs—pricing rules, promotions, and automated emails included.",
                },
              ].map((block, i) => (
                <FadeIn key={block.h} delay={i * 0.08}>
                  <div>
                    <h3 className="mb-3 text-left text-lg font-semibold text-white sm:text-xl">
                      {block.h}
                    </h3>
                    <p className="leading-relaxed">{block.p}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* SVG – mobiilis teine, desktopil vasakul + STICKY
              NB: sticky on nüüd veerul endal */}
          <div className="order-2 w-full lg:order-1 lg:w-[600px] lg:self-start lg:sticky lg:top-[120px]">
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[480px] lg:max-w-[620px]">
              <div className="pointer-events-none absolute -top-10 h-80 w-80 rounded-full" />
              <div className="pointer-events-none absolute -top-13 h-112 w-112 bg-blue-800/15 blur-3xl" />

              <svg
                width="620"
                height="394"
                viewBox="0 0 620 394"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M525.093 339.317H511.138V312H525.093C532.624 312 538.75 318.126 538.75 325.657C538.75 333.188 532.624 339.317 525.093 339.317ZM515.612 334.843H525.093C530.157 334.843 534.276 330.721 534.276 325.66C534.276 320.599 530.154 316.477 525.093 316.477H515.612V334.843ZM515.612 339.317H501.66C494.129 339.317 488.003 333.191 488.003 325.66C488.003 318.129 494.129 312 501.66 312H515.615V339.317H515.612ZM501.66 316.474C496.596 316.474 492.477 320.596 492.477 325.657C492.477 330.718 496.596 334.843 501.66 334.843H511.141V316.474H501.66ZM515.612 362.157H501.66C494.129 362.157 488.003 356.031 488.003 348.5C488.003 340.969 494.129 334.843 501.66 334.843H515.615V362.157H515.612ZM501.66 339.317C496.596 339.317 492.477 343.439 492.477 348.5C492.477 353.561 496.599 357.683 501.66 357.683H511.141V339.317H501.66ZM501.733 385C494.162 385 488 378.874 488 371.343C488 363.812 494.126 357.686 501.657 357.686H515.612V371.194C515.612 378.807 509.386 385 501.733 385ZM501.66 362.157C499.226 362.16 496.892 363.129 495.17 364.85C493.449 366.572 492.481 368.905 492.477 371.34C492.477 376.404 496.629 380.523 501.736 380.523C506.922 380.523 511.144 376.337 511.144 371.191V362.157H501.66ZM525.093 362.157H524.795C517.264 362.157 511.138 356.031 511.138 348.5C511.138 340.969 517.264 334.843 524.795 334.843H525.093C532.624 334.843 538.75 340.969 538.75 348.5C538.75 356.031 532.624 362.157 525.093 362.157ZM524.798 339.317C519.734 339.317 515.615 343.439 515.615 348.5C515.615 353.561 519.737 357.683 524.798 357.683H525.096C530.161 357.683 534.279 353.561 534.279 348.5C534.279 343.439 530.154 339.317 525.093 339.317H524.798Z" fill="url(#paint0_linear_2809_23)"/>
                <path d="M366 255.209L293.598 153H280V224.102H290.896V168.208L357.445 262.517C360.417 260.246 363.298 257.876 366 255.209Z" fill="url(#paint1_linear_2809_23)"/>
                <path d="M335 153H345V223.799H335V153Z" fill="url(#paint2_linear_2809_23)"/>
                <line x1="215.5" y1="387.666" x2="215.5" y2="27.6605" stroke="url(#paint3_linear_2809_23)"/>
                <line x1="413.5" y1="366.006" x2="413.5" y2="6.00031" stroke="url(#paint4_linear_2809_23)"/>
                <line y1="120.163" x2="360.006" y2="120.163" stroke="url(#paint5_linear_2809_23)"/>
                <line x1="260" y1="272.163" x2="620.006" y2="272.163" stroke="url(#paint6_linear_2809_23)"/>
                <path d="M137.152 0.00263771C133.575 -0.0370848 130.448 0.377963 128.151 0.8345C127.002 1.06278 126.048 1.29675 125.358 1.48813C125.256 1.51638 125.211 1.551 125.121 1.57725C122.991 1.22999 120.727 0.990925 118.227 0.953338C113.475 0.880725 109.365 1.955 106.077 3.74596C102.828 2.69759 96.1158 0.892088 89.0233 1.25034C84.0933 1.49946 78.6911 2.88696 74.7033 6.80609C70.7154 10.7252 68.6146 16.7962 69.0585 25.0473C69.181 27.3243 69.8609 31.0246 71.0194 35.8318C72.1778 40.6391 73.8018 46.2936 75.8324 51.4293C77.8629 56.5651 80.0843 61.1848 83.5569 64.3231C85.2931 65.8923 87.6885 67.1973 90.5089 67.0861C92.4846 67.0081 94.2836 66.2179 95.8269 65.0361C96.5784 65.9545 97.3543 66.3577 98.0848 66.7296C99.0056 67.1982 99.9203 67.4943 100.848 67.71C102.514 68.0974 105.35 68.6276 108.691 68.0962C109.83 67.915 111.03 67.5517 112.226 67.0564C112.272 68.2995 112.322 69.5111 112.375 70.7404C112.543 74.6234 112.636 78.2278 113.89 81.3764C114.093 81.8863 114.654 84.5339 116.831 86.8726C119.009 89.2114 123.289 90.6638 128.151 89.695C131.576 89.0126 135.922 87.7928 138.816 83.9611C141.68 80.1701 142.989 74.7395 143.243 65.9274C143.307 65.4526 143.373 65.0281 143.451 64.6499L144.045 64.7093H144.224C147.882 64.8641 151.841 64.3886 155.157 62.9564C158.094 61.6892 160.314 60.4112 161.93 58.1434C162.335 57.5765 162.79 56.8774 162.911 55.7073C163.031 54.5371 162.328 52.7223 161.128 51.8748C158.729 50.1798 157.222 50.8211 155.602 51.1321C153.463 51.5424 151.915 51.675 150.73 51.6965C155.393 44.392 158.746 36.6353 160.653 29.7715C161.779 25.7177 162.411 21.9869 162.465 18.7195C162.521 15.4508 162.225 12.5433 160.12 10.0428C153.543 2.22766 144.31 0.0804127 137.154 0.000912705L137.152 0.00263771ZM136.291 2.37939C143.06 2.32092 151.712 4.09514 157.92 11.4705C159.316 13.1295 159.722 15.5576 159.672 18.5414C159.623 21.5251 159.035 25.0916 157.949 28.9991C155.844 36.5798 151.872 45.4091 146.273 53.3316C146.411 53.4304 146.606 53.5461 146.897 53.6584C148.064 54.1076 150.727 54.5013 156.048 53.4802C157.387 53.2231 158.387 53.0271 159.405 53.7476C159.914 54.1078 160.202 54.8306 160.148 55.3518C160.094 55.8731 159.869 56.2699 159.613 56.6293C158.588 58.0671 156.538 59.4286 153.938 60.5509C151.633 61.5459 148.344 62.0658 145.412 62.0958C143.945 62.1108 142.581 61.9826 141.431 61.6502C141.421 61.6475 141.41 61.6528 141.401 61.6502C140.92 65.8375 139.866 73.6274 139.232 77.0402C138.697 79.9284 137.774 82.2127 135.994 83.9328C134.214 85.6529 131.712 86.7045 128.329 87.379C124.144 88.2127 121.086 87.3158 119.119 85.7748C117.151 84.2337 116.241 82.1837 115.702 80.9322C115.33 80.0669 115.144 78.9483 114.959 77.4562C114.775 75.964 114.639 74.1385 114.543 72.0788C114.414 69.2715 114.366 66.032 114.395 62.6609C112.424 64.3103 110.2 65.1583 108.156 65.4833C105.378 65.9252 102.893 65.4714 101.412 65.1268C100.721 64.9662 100.011 64.7293 99.3323 64.384C98.6536 64.0387 97.9897 63.6571 97.5497 62.8985C97.3297 62.5192 97.1833 61.9916 97.312 61.4725C97.4407 60.9534 97.8035 60.5279 98.2033 60.2247C99.003 59.6184 100.053 59.2829 101.65 58.9769C104.546 58.4223 105.545 58.0404 106.165 57.5806C106.701 57.1841 107.248 56.4509 108.364 55.2336C108.359 55.1837 108.338 55.1352 108.334 55.085C106.419 55.0412 104.615 54.563 102.986 53.7481C102.378 54.3396 99.269 57.375 95.4997 61.5914C93.9198 63.3575 92.1772 64.3706 90.3302 64.4435C88.4832 64.5164 86.8166 63.6455 85.3985 62.3639C82.5635 59.8001 80.2691 55.4014 78.2995 50.4201C76.3298 45.4376 74.7441 39.9039 73.6053 35.1789C72.4667 30.4539 71.8027 26.6451 71.704 24.8101C71.2838 17.0001 73.2347 11.7314 76.606 8.41014C79.9773 5.08951 84.6097 3.83739 89.1135 3.59726C90.2394 3.53723 91.3641 3.51912 92.4706 3.56755C99.2053 3.86232 104.968 5.8333 106.434 6.3603C109.428 4.4643 113.26 3.25643 118.08 3.32993C120.532 3.3673 122.782 3.67392 124.884 4.16179C124.922 4.14423 124.924 4.1399 124.943 4.13208C124.983 4.11645 125.03 4.11395 125.062 4.10237C125.192 4.05605 125.372 4.00005 125.627 3.92411C126.136 3.77225 126.927 3.55102 127.944 3.32992C129.979 2.88772 132.908 2.40845 136.292 2.37922L136.291 2.37939ZM136.32 4.90464C133.652 4.92769 131.275 5.23865 129.458 5.58796C134.493 7.65784 138.282 10.8778 140.955 14.0552C143.156 16.672 144.611 19.2863 145.501 21.2746C145.946 22.2687 146.252 23.0902 146.422 23.7405C146.507 24.0656 146.553 24.3397 146.57 24.6317C146.579 24.7778 146.605 24.9159 146.541 25.1665C146.534 25.1905 146.519 25.2281 146.511 25.2556C146.624 28.5271 145.756 30.746 145.649 33.8714C145.57 36.1446 146.178 38.8297 146.333 41.7444C146.478 44.4855 146.142 47.4919 144.223 50.4493C144.375 50.6234 144.522 50.786 144.669 50.9543C149.722 43.5472 153.394 35.3606 155.335 28.3756C156.379 24.6145 156.924 21.2121 156.969 18.5121C157.013 15.812 156.468 13.8326 155.78 13.0158C150.19 6.37459 142.575 4.85051 136.32 4.90464ZM118.049 5.85539C113.424 5.78487 110.041 6.93199 107.443 8.73726C107.225 8.88905 106.997 9.05192 106.789 9.21261C104.113 11.2844 102.325 14.1184 101.145 17.0262C99.768 20.4182 99.2581 23.8116 99.065 26.0876C99.0859 26.0767 99.1033 26.0688 99.1244 26.0579C100.566 25.3118 102.476 24.5612 104.502 24.1268C105.514 23.9096 106.546 23.7698 107.592 23.7703C108.637 23.7707 109.692 23.9201 110.681 24.2753C112.66 24.9858 114.279 26.663 114.87 29.2071C117.709 41.4156 113.985 45.9496 112.612 49.3796C112.612 49.3817 112.613 49.4072 112.612 49.4093C112.035 50.8572 111.55 52.1408 111.276 53.2122C111.454 53.1698 111.635 53.1075 111.81 53.0933C112.779 53.0147 113.528 53.3355 113.979 53.5093C115.358 54.0408 116.322 55.1433 116.831 56.4208C116.958 56.7398 117.039 57.0842 117.099 57.4309C117.099 57.4507 117.099 57.4705 117.099 57.4903C117.103 57.52 117.124 57.5496 117.128 57.5794C117.17 57.7045 117.19 57.8348 117.188 57.9657C117.038 62.946 117.061 67.9503 117.247 71.9882C117.34 74.0073 117.49 75.7867 117.663 77.1873C117.836 78.5879 118.073 79.6497 118.228 80.0097C118.743 81.2087 119.508 82.7738 120.872 83.8422C122.236 84.9106 124.19 85.6236 127.764 84.9117C130.863 84.2939 132.757 83.4414 134.033 82.2081C135.309 80.9747 136.07 79.2543 136.558 76.6227C137.281 72.7267 138.735 61.5639 138.935 59.2427C138.932 59.1898 138.938 59.1462 138.935 59.0941C138.935 59.0743 138.935 59.0545 138.935 59.0347C138.867 57.451 139.128 56.2278 139.678 55.2913C140.252 54.312 141.137 53.712 141.906 53.39C142.285 53.2311 142.649 53.1443 142.946 53.0632C142.714 52.7512 142.389 52.3424 141.965 51.8451C141.145 50.8813 140.081 49.5627 139.262 47.7155C139.174 47.5183 138.759 46.799 138.222 45.9032C137.685 45.0073 137.03 43.8711 136.321 42.6055C134.902 40.0742 133.349 37.007 132.547 34.0195C131.746 31.032 131.625 27.9431 133.676 25.7602C135.495 23.8255 138.667 23.0231 143.451 23.4726C143.312 23.0748 143.242 22.7541 143.005 22.2248C142.204 20.434 140.813 18.0383 138.786 15.6293C134.731 10.8112 128.188 6.00929 118.048 5.85466L118.049 5.85539ZM91.3992 6.06339C90.683 6.04914 89.978 6.05489 89.2605 6.09314C85.1855 6.31039 81.3217 7.41876 78.5651 10.1336C75.8089 12.8488 74.0094 17.2925 74.4057 24.6611C74.4807 26.055 75.1288 29.9705 76.2477 34.6138C77.3666 39.257 78.944 44.7301 80.8527 49.5575C82.7614 54.385 85.0702 58.5918 87.27 60.5798C88.3698 61.5737 89.3377 61.9511 90.2112 61.9166C91.0847 61.8821 92.1346 61.4222 93.4199 59.9855C96.9984 55.9825 99.8066 53.2205 100.728 52.3205C97.3236 49.6211 95.2894 45.2515 96.0046 40.4961C96.4211 37.727 96.4701 35.1181 96.4205 33.0688C96.375 31.1846 96.2599 29.9271 96.2423 29.0876C96.2244 29.0095 96.2144 28.9299 96.2126 28.85V28.8202C96.2103 28.7354 96.0492 22.4661 98.6191 16.134C99.7503 13.3453 101.424 10.5278 103.937 8.23112C101.283 7.42762 96.4155 6.16326 91.3992 6.06339ZM140.272 25.8796C137.866 25.986 136.477 26.626 135.726 27.4245C134.583 28.6413 134.485 30.7914 135.191 33.4259C135.898 36.0604 137.353 38.9966 138.727 41.4475C139.414 42.6729 140.06 43.7874 140.599 44.6859C141.137 45.5843 141.546 46.2229 141.787 46.7655C142.013 47.275 142.25 47.7171 142.5 48.1321C143.568 46.0463 143.742 43.998 143.629 41.8634C143.489 39.2289 142.85 36.514 142.946 33.7824C143.056 30.5743 143.757 28.5409 143.807 26.0579C142.922 25.9565 142.095 25.8929 141.371 25.8796C140.985 25.8725 140.615 25.8644 140.272 25.8796ZM107.592 26.2956C106.807 26.2952 105.95 26.4095 105.096 26.5927C103.388 26.9589 101.692 27.6191 100.461 28.2564C99.8461 28.575 99.3289 28.896 99.0355 29.118C98.9846 29.1565 98.9836 29.1755 98.9464 29.2071C98.9671 29.7582 99.1072 31.0582 99.1543 33.01C99.206 35.1489 99.1527 37.9017 98.7087 40.8532C97.7443 47.2656 102.75 52.5798 108.632 52.5885C108.974 51.2708 109.525 49.9279 110.087 48.5182C111.727 44.4154 114.943 41.4249 112.227 29.742C111.783 27.8341 110.91 27.0565 109.701 26.6225C109.097 26.4055 108.377 26.296 107.592 26.2956ZM139.738 27.068C140.004 27.074 140.235 27.1096 140.451 27.1572C140.667 27.2047 140.864 27.2677 141.015 27.3651C141.167 27.4625 141.286 27.6058 141.313 27.781C141.314 27.7897 141.312 27.8021 141.313 27.8108C141.33 27.9838 141.262 28.1398 141.164 28.3158C141.061 28.5007 140.909 28.6946 140.718 28.8803C140.338 29.2517 139.812 29.6002 139.174 29.6825C138.536 29.7651 137.94 29.567 137.51 29.2962C137.295 29.1609 137.109 29.0053 136.975 28.8506C136.841 28.6959 136.763 28.543 136.737 28.3752C136.712 28.1999 136.798 28.0321 136.916 27.8999C137.033 27.7677 137.168 27.644 137.361 27.5434C137.748 27.3423 138.283 27.2043 138.876 27.1274C139.173 27.089 139.472 27.062 139.738 27.068ZM107.77 27.6919C108.049 27.6857 108.353 27.7113 108.662 27.7513C109.279 27.8312 109.815 27.9782 110.236 28.197C110.447 28.3064 110.628 28.4511 110.771 28.6129C110.914 28.7747 111.016 28.9893 110.979 29.2368C110.944 29.4696 110.832 29.6282 110.682 29.8013C110.532 29.9744 110.35 30.1596 110.118 30.3063C109.652 30.5999 109.011 30.8138 108.305 30.7223C107.599 30.6312 107.019 30.2586 106.612 29.8607C106.408 29.6618 106.251 29.4431 106.136 29.2368C106.022 29.0305 105.918 28.846 105.958 28.5832L106.018 28.2267H106.136C106.201 28.1527 106.297 28.0686 106.374 28.0187C106.559 27.8996 106.763 27.8327 106.998 27.781C107.233 27.7293 107.492 27.6982 107.77 27.6919ZM144.522 55.2619C143.927 55.4568 143.445 55.5362 143.036 55.7076C142.627 55.8789 142.317 56.0641 142.056 56.5097C141.802 56.9417 141.577 57.7052 141.64 59.0053C141.71 59.0571 141.903 59.1473 142.234 59.243C142.927 59.4432 144.096 59.583 145.383 59.5698C147.957 59.5435 151.127 58.9894 152.811 58.2626C154.412 57.5711 155.784 56.6421 156.614 55.9452C150.998 57.0221 147.802 56.7527 145.859 56.0046C145.298 55.7886 144.879 55.5331 144.522 55.2619ZM112.048 55.5882C111.833 55.6056 111.516 55.6798 110.919 56.3012C109.513 57.7617 109.018 58.6808 107.859 59.5396C106.7 60.3983 105.19 60.8656 102.184 61.4409C101.233 61.6233 100.706 61.8174 100.342 61.9757C100.458 62.0632 100.43 62.0624 100.61 62.154C101.046 62.3761 101.611 62.5832 102.066 62.6888C103.361 62.9903 105.496 63.338 107.71 62.9859C109.924 62.6337 112.22 61.6544 114.187 59.0939C114.525 58.6541 114.555 57.982 114.276 57.2816C113.997 56.5812 113.376 55.9942 112.939 55.8259C112.514 55.6621 112.262 55.5707 112.048 55.5882Z" fill="url(#paint7_linear_2809_23)"/>
                <path d="M545.749 18.1482L527.411 7.59588C524.469 5.89536 521.132 5 517.734 5C514.337 5 510.999 5.89536 508.058 7.59588L489.634 18.1482C483.719 21.6092 480 28.0251 480 34.8632V56.0524C480 62.9746 483.719 69.3061 489.634 72.7675L507.973 83.4038C510.914 85.1044 514.252 85.9998 517.65 85.9998C521.047 85.9998 524.385 85.1044 527.326 83.4038L545.665 72.7675C551.665 69.3061 555.299 62.9749 555.299 56.0524V34.8632C555.468 28.0254 551.75 21.6096 545.749 18.1482ZM517.692 64.3252C507.297 64.3252 498.846 55.8834 498.846 45.5002C498.846 35.1163 507.297 26.6744 517.692 26.6744C528.087 26.6744 536.622 35.1163 536.622 45.5002C536.622 55.8834 528.171 64.3252 517.692 64.3252Z" fill="url(#paint8_linear_2809_23)"/>
                <path d="M72.0303 305.246C71.845 304.496 72.5407 303.827 73.2832 304.04L94.9176 310.269C95.1113 310.268 95.3028 310.323 95.4664 310.427L138.134 322.711C138.311 322.715 138.485 322.765 138.637 322.856L160.273 329.085C161.016 329.299 161.249 330.238 160.691 330.774L95.4016 393.578C94.8443 394.114 93.9157 393.846 93.7303 393.095L82.8999 349.25C82.8855 349.205 82.8741 349.159 82.8659 349.113L72.0303 305.246ZM90.5624 371.896L95.2627 390.924L109.417 377.308L90.5624 371.896ZM105.142 356.848L91.4382 370.057L109.694 375.298L105.142 356.848ZM107.177 356.706L111.714 375.098L125.381 361.952L107.177 356.706ZM85.2499 350.388L89.8073 368.839L103.495 355.646L85.2499 350.388ZM121.303 341.252L107.379 354.674L125.935 360.021L121.303 341.252ZM123.254 340.775L127.886 359.543L141.848 346.113L123.254 340.775ZM99.7593 335.024L85.8055 348.458L104.395 353.814L99.7593 335.024ZM101.703 334.518L106.255 352.968L119.959 339.758L101.703 334.518ZM79.7819 328.252L84.4148 347.009L98.3586 333.585L79.7819 328.252ZM137.559 325.648L123.855 338.857L142.112 344.099L137.559 325.648ZM139.518 325.2L144.135 343.913L158.044 330.534L139.518 325.2ZM115.926 319.461L102.284 332.595L120.454 337.811L115.926 319.461ZM117.873 318.968L122.432 337.44L136.14 324.227L117.873 318.968ZM94.3673 313.206L80.6633 326.415L98.9195 331.656L94.3673 313.206ZM96.3276 312.765L100.868 331.169L114.539 318.008L96.3276 312.765ZM74.3968 306.451L79.0286 325.202L92.9425 311.79L74.3968 306.451Z" fill="url(#paint9_linear_2809_23)"/>
                <defs>
                  <linearGradient id="paint0_linear_2809_23" x1="509" y1="342.5" x2="539" y2="385" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient id="paint1_linear_2809_23" x1="315.328" y1="227.286" x2="350.928" y2="267.523" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint2_linear_2809_23" x1="340" y1="153" x2="340" y2="223.799" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint3_linear_2809_23" x1="216.5" y1="387.666" x2="216.5" y2="27.6605" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint4_linear_2809_23" x1="414.5" y1="366.006" x2="414.5" y2="6.00031" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint5_linear_2809_23" x1="0" y1="121.163" x2="360.006" y2="121.163" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint6_linear_2809_23" x1="260" y1="273.163" x2="620.006" y2="273.163" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint7_linear_2809_23" x1="115.576" y1="37" x2="162.576" y2="90" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient id="paint8_linear_2809_23" x1="517.153" y1="41.9998" x2="555.153" y2="85.9998" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient id="paint9_linear_2809_23" x1="105.5" y1="319.5" x2="161" y2="394" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ============ APIs & PAYMENT SOLUTIONS ============ */}
      <section className="relative z-10 flex w-full flex-col justify-center overflow-hidden bg-black py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-black" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-16 px-4 sm:px-6 lg:flex-row">
          {/* Left – text */}
          <div className="max-w-[560px]">
            <h2 className="mb-5 text-2xl font-semibold md:text-3xl">
              APIs &amp; Payment solutions
            </h2>
            <p className="mb-4 text-[15px] leading-relaxed text-gray-300">
              We primarily use the Next.js framework, and the content management
              system (CMS) is chosen based on your specific needs.
            </p>
            <p className="text-[15px] leading-relaxed text-gray-300">
              We regularly work with API integrations, enabling both custom and
              standard solutions—payment gateways, shipping systems, inventory
              management, and accounting software.
            </p>
          </div>

          {/* Right – mockup */}
          <div className="flex w-full justify-center lg:w-auto lg:justify-end">
            <div className="relative">
              <div className="pointer-events-none absolute -right-16 -top-10 h-[420px] w-[420px] rounded-full bg-[#045bdb]/25 blur-3xl" />
              <div className="pointer-events-none absolute right-0 top-6 h-[320px] w-[320px] rounded-full bg-white/5 blur-2xl" />
              <FadeIn>
                <Image
                  src="/mockups/payment.png"
                  alt="Payment mockup"
                  width={420}
                  height={420}
                  className="relative z-10 object-contain drop-shadow-[0_0_25px_rgba(30,100,255,0.25)]"
                  priority
                />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURE SHOWCASE ============ */}
      <FeatureShowcase
        title="Features"
        main={{
          heading: "Fast checkout & scalable architecture",
          description:
            "An optimized cart and payment flow that reduces drop-offs. The architecture lets you add marketing pages, B2B price lists, and custom features as you grow.",
          imageSrc: "/mockups/checkout.png",
          imageAlt: "Checkout flow",
          gradientFrom: "#498DAA",
          gradientTo: "#498DAA",
        }}
        items={[
          {
            icon: CreditCard,
            title: "Payment solutions",
            description:
              "Montonio, Stripe, MakeCommerce, bank links. Refunds and payment statuses via API.",
          },
          {
            icon: Truck,
            title: "Shipping solutions",
            description:
              "Itella / Omniva / DPD — parcel lockers, courier, in-store pickup; smart, rule-based shipping rates.",
          },
          {
            icon: Blocks,
            title: "Headless CMS",
            description:
              "Sanity / Payload — products, categories, promotions, landings — all managed in one admin.",
          },
        ]}
        theme={{
          borderColor: "#2B2A2A",
          titleColor: "#FEFEFE",
          bodyColor: "#CDCDDD",
          iconGradientFrom: "#38BDF8",
          iconGradientTo: "#9333EA",
        }}
      />

      {/* ============ VALUE TILES ============ */}
      <section className="mx-auto max-w-[1282px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              h: "B2C & B2B",
              p: "Customer groups, wholesale pricing, verified accounts, credit limits, PDF quotes.",
            },
            {
              h: "Sales funnel",
              p: "Upsell, related products, abandoned cart recovery, coupons, and segmentation.",
            },
            {
              h: "Low maintenance cost",
              p: "Fewer plugin dependencies — easier to update and scale.",
            },
          ].map((t, i) => (
            <FadeIn key={t.h} delay={i * 0.06}>
              <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] p-6">
                <h4 className="mb-2 text-lg font-semibold text-white">{t.h}</h4>
                <p className="text-sm text-gray-300">{t.p}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <FaqSection
        title="Questions about e-commerce?"
        subtitle="Everything you need to know about choosing and launching your online store."
        items={[
          {
            q: "Can you migrate my existing store?",
            a: "Yes. We help with data import (products, customers, orders) and URL preservation for SEO.",
          },
          {
            q: "Which payment solutions do you support?",
            a: "Montonio, Stripe, MakeCommerce, and more. We’ll choose the best option for your business together.",
          },
          {
            q: "Can you enable B2B pricing and verified clients?",
            a: "Yes. We can implement customer groups, special pricing, and access roles.",
          },
          {
            q: "How fast can we go LIVE?",
            a: "Starter solution ~2–4 weeks; more complex projects depend on integrations and design.",
          },
          {
            q: "Is a maintenance contract required?",
            a: "We recommend it. We offer monthly maintenance, reporting, and optimization packages.",
          },
        ]}
      />

      <div className="h-12" />
    </div>
  );
}
