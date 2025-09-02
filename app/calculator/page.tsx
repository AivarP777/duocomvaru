// app/calculator/page.tsx

import PriceCalculator from '@/components/PriceCalculator'
import { getCalcData } from '@/lib/getCalcData'
import { notFound } from 'next/navigation'

// Taasta iga 60s; kui tahad alati värskelt, kasuta: export const dynamic = 'force-dynamic'
export const revalidate = 60

export const metadata = {
  title: 'Price Calculator — DuoCom',
  description: 'Hinda oma kodulehe või e-poe arendust kiirelt ja läbipaistvalt.',
}

export default async function Page() {
  const data = await getCalcData()

  // Kui Sanity pole veel sisustatud
  if (!data?.parents?.length) {
      // Võid ka tagastada custom tühja-oleku UI, aga notFound on OK
      notFound()
    }
    console.log('Calculator data:', data)

  return (
    <main className="min-h-[100svh] bg-black text-white">
      <section className="mx-auto max-w-6xl px-4 py-10">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold">Price Calculator</h1>
          <p className="mt-2 opacity-70">
            Vali tüüp (e-pood või koduleht), lisa moodulid ja näed kohe hinda ning ajakulu.
          </p>
        </header>

        <PriceCalculator data={data} />
      </section>
    </main>
  )
}
