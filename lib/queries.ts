export const calcFlatQuery = /* groq */ `
{
  "settings": *[_type == "calcSettings"][0],
  "parents": *[_type == "calcParent"] | order(order asc) {
    _id, title, "key": slug.current, basePrice, order
  },
  "categories": *[_type == "calcCategory"] | order(order asc) {
    _id, title, "key": slug.current, multiple, order,
    "parentId": parent._ref,
    "parentKey": parent->slug.current
  },
  "inputs": *[_type == "calcInput"] | order(order asc) {
    _id, label, "id": coalesce(id, slug.current), price, hours, defaultSelected, order,
    "categoryId": category._ref,
    "categoryKey": category->slug.current
  }
}
`
