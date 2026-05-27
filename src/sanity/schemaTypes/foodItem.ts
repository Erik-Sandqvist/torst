import { defineField, defineType } from "sanity"

export const foodItem = defineType({
  name: "foodItem",
  title: "Maträtt",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Namn",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: [
          { title: "Smårätter & Snacks", value: "snack" },
          { title: "Förrätter", value: "starter" },
          { title: "Huvudrätter", value: "main" },
          { title: "Dessert", value: "dessert" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Beskrivning",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "price",
      title: "Pris (kr)",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "allergens",
      title: "Allergener",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Gluten", value: "Gluten" },
          { title: "Mjölk", value: "Mjölk" },
          { title: "Ägg", value: "Ägg" },
          { title: "Fisk", value: "Fisk" },
          { title: "Skaldjur", value: "Skaldjur" },
          { title: "Nötter", value: "Nötter" },
          { title: "Jordnötter", value: "Jordnötter" },
          { title: "Soja", value: "Soja" },
          { title: "Selleri", value: "Selleri" },
          { title: "Sesam", value: "Sesam" },
        ],
      },
    }),
    defineField({
      name: "available",
      title: "Tillgänglig",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "category" },
  },
})
