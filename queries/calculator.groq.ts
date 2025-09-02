// /queries/calculator.groq.ts
export const CALCULATOR = `
*[_type=="priceCalculator"][0]{
  baseRateEur, hoursPerWeek, pricePadding, eurUsdRate,
  categories[]{
    key, title,
    "steps": steps[]|order(order asc){
      id, title, order,
      fields[]{
        key, label,
        options[]{ id, label, addHours, addPrice }
      }
    }
  }
}
`
