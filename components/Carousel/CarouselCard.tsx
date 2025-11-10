import clsx from "clsx"

export interface CarouselCardProps {
  title: string
  content: string
  author: string
  company: string
  isActive?: boolean
}

export default function CarouselCard({
  title,
  content,
  author,
  company,
  isActive,
}: CarouselCardProps) {
  return (
    <div className={clsx("relative", isActive ? "z-10" : "z-0")}>
      {/* Glow layer ainult aktiivsel */}
      {isActive && (
        <span
          aria-hidden
          className="
            pointer-events-none absolute
            top-full left-1/2 -translate-x-1/2 -translate-y-[80%]
            w-[110%] h-[70%]
            rounded-full
            bg-[linear-gradient(to_bottom,#A76BF2_50%,#498DAA_50%,#C22B89_70%,transparent_100%)]
            opacity-30 blur-3xl
            -z-10
          "
        />
      )}

      {/* Border wrapper */}
      <div
  className={clsx(
    "rounded-xl p-[2px] mb-25 drop-shadow-2xl transition-all duration-300",
    isActive
      ? "bg-[conic-gradient(from_180deg,#A76BF2,#498DAA,#C22B89,#A76BF2)] scale-[1.03] -translate-y-5"
      : "bg-[#25292F] translate-y-0"
  )}
>

        {/* Kaardi sisu */}
        <div
          className={clsx(
            // flex, et autor plokk oleks alati all,
            // ja kaart saab vajadusel kõrgemaks minna
            "rounded-[0.75rem] bg-[#0b0d12] text-white flex flex-col justify-between",
            "p-4",
            "md:p-6 md:min-h-[220px]" // ⬅️ min-height, mitte md:h
          )}
        >
          <div>
            <h3
              className={clsx(
                "mb-2 font-semibold",
                isActive ? "text-lg md:text-2xl" : "text-base md:text-lg"
              )}
            >
              {title}
            </h3>

            <p
              className={clsx(
                "mb-4 leading-relaxed",
                isActive ? "text-sm md:text-base" : "text-xs md:text-sm"
              )}
            >
              {content}
            </p>
          </div>

          <div
            className={clsx(
              "text-gray-400",
              isActive ? "flex items-center gap-3" : "text-xs md:text-sm"
            )}
          >
            {isActive && (
              <div className="size-7 md:size-8 rounded-full bg-white/10 grid place-items-center text-[10px] md:text-xs">
                ★
              </div>
            )}
            <div>
              <div className="text-xs md:text-sm">{author}</div>
              <div className="text-[10px] md:text-xs">{company}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
