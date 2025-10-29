import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import * as React from "react";

type Gradient = {
  /** CSS värv (nt "#C22B89" | "rgb(…)" | "hsl(…)" ) */
  from?: string;
  via?: string;      // valikuline – kui jätad vahele, tehakse 2-värviline gradient
  to?: string;
  /** CSS nurk, nt "90deg" või "to right". Vaikimisi 90deg (vasak → parem) */
  angle?: string;
};

type EmailFormProps = {
  /** Üle kirjuta ääre- (border) gradienti värvid */
  gradient?: Gradient;
  /** Lisa oma className, kui tahad märkeid/suurust muuta */
  className?: string;
  /** submit handler (nt vormi saatmine) */
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
};

export function EmailForm({
  gradient,
  className,
  onSubmit,
}: EmailFormProps) {
  // Vaikeväärtused = sinu senine gradient
  const from = gradient?.from ?? "#C22B89";
  const via  = gradient?.via  ?? "#498DAA";
  const to   = gradient?.to   ?? "#A76BF2";
  const angle = gradient?.angle ?? "90deg";

  // Kui via puudub, teeme 2-värvilise gradienti
  const bg = via
    ? `linear-gradient(${angle}, ${from}, ${via}, ${to})`
    : `linear-gradient(${angle}, ${from}, ${to})`;

  return (
    <form
      onSubmit={onSubmit}
      className={[
        // mõõdud/raadius/1px “border”
        "relative mb-5 h-[50px] w-[367px] rounded-full p-[1px]",
        className ?? "",
      ].join(" ")}
      // gradient läheb otse inline-stiilina, et saaks värve dünaamiliselt muuta
      style={{ background: bg }}
    >
      {/* sisemine must taust – gradient jääb nähtavaks ainult ääres */}
      <div className="flex h-full flex-1 items-center rounded-full bg-black px-2">
        <Input
          type="email"
          placeholder="Enter Your Email"
          className="flex-1 border-none bg-transparent text-white placeholder:text-zinc-300 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <Button
          type="submit"
          variant="secondary"
          className="ml-2 h-10 rounded-full bg-white px-8 font-medium text-black"
        >
          <h3>Lets Talk</h3>
        </Button>
      </div>
    </form>
  );
}
