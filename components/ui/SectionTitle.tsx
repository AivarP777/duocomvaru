import React from "react";

export default function SectionTitle({
  children,
  center,
}: React.PropsWithChildren<{ center?: boolean }>) {
  return (
    <h2
      className={`text-3xl md:text-[48px] md:leading-[60px] font-medium ${
        center ? "text-center" : ""
      } bg-[linear-gradient(92.65deg,#717186_-21.07%,#FEFEFE_38.96%,#887AB4_110.06%)]
         bg-clip-text text-transparent`}
    >
      {children}
    </h2>
  );
}
