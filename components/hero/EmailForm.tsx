import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function EmailForm() {
  return (
    <form
  className="relative flex items-center w-full max-w-[367px] h-[50px] rounded-full p-[1px] mb-5
             bg-gradient-to-r from-[#C22B89] via-[#498DAA] to-[#A76BF2]
             shadow-[0_0_15px_rgba(167,107,242,0.4)] animate-fade-up"
>
      <div className="flex items-center flex-1 h-full rounded-full px-2 bg-black/90">
        <Input
          type="email"
          placeholder="Enter Your Email"
          className="flex-1 border-none bg-transparent text-white placeholder:text-zinc-300 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <Button
          type="submit"
          variant="secondary"
          className="rounded-full bg-white text-black font-medium px-8 h-10 ml-2
                     transition-all duration-300 cursor-pointer
                     hover:shadow-[0_0_12px_rgba(255,255,255,0.6)] hover:scale-[1.03]"
        >
          <h3>Lets Talk</h3>
        </Button>
      </div>
    </form>
  );
}
