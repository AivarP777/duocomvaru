'use client'
export default function SummaryCard({
  priceMin, priceMax, hours, weeks, onSubmit
}: {
  priceMin: number
  priceMax: number
  hours: number
  weeks: number
  onSubmit?: () => void
}) {
  return (
    <aside className="sticky top-6 border rounded-2xl p-6 h-fit bg-white">
      <h4 className="text-base font-semibold mb-3">Summary</h4>
      <ul className="text-sm space-y-1 mb-5">
        <li>Estimated price: <b>€{priceMin} – €{priceMax}</b></li>
        <li>Workload: <b>{hours} h</b></li>
        <li>Timeline: <b>{weeks} weeks</b></li>
      </ul>
      <button
        onClick={onSubmit}
        className="w-full rounded-xl border px-4 py-2 hover:bg-black hover:text-white transition"
      >
        Send inquiry
      </button>
    </aside>
  )
}
