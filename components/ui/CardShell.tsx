import React from "react";

type Props = React.PropsWithChildren<{
  className?: string;
  glow?: boolean; // saad vajadusel välja lülitada
}>;

export default function CardShell({ className = "", glow = true, children }: Props) {
  return (
    <div
      className={[
        "relative rounded-[16px] border border-[#2B2A2A] bg-black/10",
        "shadow-[inset_0_0_200px_-22px_rgba(61,61,61,0.55)]",
        "transition-colors",
        glow
          ? [
              // õrn radiaalne glow ainult SEL elemendil hoveril
              'before:content-[""] before:absolute before:-inset-2 before:rounded-[22px]',
              "before:opacity-0 hover:before:opacity-100 before:transition before:duration-300",
              "before:blur-2xl before:-z-10",
              'before:[background:radial-gradient(60%_60%_at_50%_50%,rgba(167,107,242,0.22),rgba(73,141,170,0.16)_60%,transparent_100%)]',
              "hover:border-[#444]",
            ].join(" ")
          : "",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
